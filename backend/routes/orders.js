import express from 'express';
import Stripe from 'stripe';
import pool from '../database/connection.js';
import { authenticate, requireVerified } from '../middleware/auth.js';
import { sendOrderConfirmationEmail } from '../utils/email.js';

const router = express.Router();
const stripe = process.env.STRIPE_SECRET_KEY 
  ? new Stripe(process.env.STRIPE_SECRET_KEY)
  : null;

// All order routes require authentication and verified email
router.use(authenticate);
router.use(requireVerified);

// Get user orders
router.get('/', async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT o.*,
        COALESCE(
          json_agg(
            jsonb_build_object(
              'id', oi.id,
              'product_id', oi.product_id,
              'product_title', oi.product_title,
              'product_price', oi.product_price,
              'quantity', oi.quantity,
              'subtotal', oi.subtotal
            )
          ) FILTER (WHERE oi.id IS NOT NULL),
          '[]'
        ) as items
      FROM orders o
      LEFT JOIN order_items oi ON o.id = oi.order_id
      WHERE o.user_id = $1
      GROUP BY o.id
      ORDER BY o.created_at DESC`,
      [req.user.id]
    );

    res.json({ orders: result.rows });
  } catch (error) {
    console.error('Get orders error:', error);
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
});

// Get single order
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `SELECT o.*,
        COALESCE(
          json_agg(
            jsonb_build_object(
              'id', oi.id,
              'product_id', oi.product_id,
              'product_title', oi.product_title,
              'product_price', oi.product_price,
              'quantity', oi.quantity,
              'subtotal', oi.subtotal
            )
          ) FILTER (WHERE oi.id IS NOT NULL),
          '[]'
        ) as items
      FROM orders o
      LEFT JOIN order_items oi ON o.id = oi.order_id
      WHERE o.id = $1 AND o.user_id = $2
      GROUP BY o.id`,
      [id, req.user.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Order not found' });
    }

    res.json({ order: result.rows[0] });
  } catch (error) {
    console.error('Get order error:', error);
    res.status(500).json({ error: 'Failed to fetch order' });
  }
});

// Checkout and create order
router.post('/checkout', async (req, res) => {
  const client = await pool.connect();
  
  try {
    await client.query('BEGIN');

    const { shipping_address, billing_address, payment_method_id } = req.body;

    // Validate addresses
    if (!shipping_address || !billing_address) {
      await client.query('ROLLBACK');
      return res.status(400).json({ error: 'Shipping and billing addresses are required' });
    }

    // Get user cart
    const cartResult = await client.query(
      `SELECT ci.product_id, ci.quantity, p.title, p.price, p.stock
       FROM cart_items ci
       JOIN products p ON ci.product_id = p.id
       WHERE ci.user_id = $1`,
      [req.user.id]
    );

    if (cartResult.rows.length === 0) {
      await client.query('ROLLBACK');
      return res.status(400).json({ error: 'Cart is empty' });
    }

    // Check stock and calculate total
    let total = 0;
    const orderItems = [];

    for (const item of cartResult.rows) {
      if (item.stock < item.quantity) {
        await client.query('ROLLBACK');
        return res.status(400).json({ 
          error: `Insufficient stock for ${item.title}. Available: ${item.stock}` 
        });
      }

      const subtotal = parseFloat(item.price) * item.quantity;
      total += subtotal;

      orderItems.push({
        product_id: item.product_id,
        product_title: item.title,
        product_price: parseFloat(item.price),
        quantity: item.quantity,
        subtotal
      });
    }

    // Create Stripe payment intent
    let paymentIntent;
    if (stripe && payment_method_id) {
      try {
        paymentIntent = await stripe.paymentIntents.create({
          amount: Math.round(total * 100), // Convert to cents
          currency: 'usd',
          payment_method: payment_method_id,
          confirm: true,
          return_url: `${process.env.FRONTEND_URL}/orders`
        });

        if (paymentIntent.status !== 'succeeded') {
          await client.query('ROLLBACK');
          return res.status(400).json({ error: 'Payment failed' });
        }
      } catch (stripeError) {
        await client.query('ROLLBACK');
        return res.status(400).json({ error: stripeError.message || 'Payment processing failed' });
      }
    } else {
      // For testing without Stripe - create mock payment
      paymentIntent = {
        id: 'test_payment_' + Date.now(),
        status: 'succeeded'
      };
    }

    // Create order
    const orderResult = await client.query(
      `INSERT INTO orders (user_id, total, shipping_address, billing_address, payment_id, payment_status, status)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING *`,
      [
        req.user.id,
        total,
        JSON.stringify(shipping_address),
        JSON.stringify(billing_address),
        paymentIntent.id,
        paymentIntent.status,
        'pending'
      ]
    );

    const order = orderResult.rows[0];

    // Create order items and update stock
    for (const item of orderItems) {
      await client.query(
        `INSERT INTO order_items (order_id, product_id, product_title, product_price, quantity, subtotal)
         VALUES ($1, $2, $3, $4, $5, $6)`,
        [order.id, item.product_id, item.product_title, item.product_price, item.quantity, item.subtotal]
      );

      await client.query(
        'UPDATE products SET stock = stock - $1 WHERE id = $2',
        [item.quantity, item.product_id]
      );
    }

    // Clear cart
    await client.query('DELETE FROM cart_items WHERE user_id = $1', [req.user.id]);

    await client.query('COMMIT');

    // Send confirmation email
    await sendOrderConfirmationEmail(req.user.email, order);

    res.status(201).json({
      message: 'Order created successfully',
      order: {
        id: order.id,
        status: order.status,
        total: order.total,
        payment_status: order.payment_status
      }
    });
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('Checkout error:', error);
    
    if (error.type === 'StripeCardError') {
      return res.status(400).json({ error: error.message });
    }
    
    res.status(500).json({ error: 'Checkout failed' });
  } finally {
    client.release();
  }
});

export default router;
