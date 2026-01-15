import express from 'express';
import pool from '../database/connection.js';

const router = express.Router();

// Get all products with filters, search, and pagination
router.get('/', async (req, res) => {
  try {
    const {
      page = 1,
      limit = 12,
      category,
      search,
      sort = 'created_at',
      order = 'DESC',
      minPrice,
      maxPrice,
      featured
    } = req.query;

    const offset = (parseInt(page) - 1) * parseInt(limit);
    const validSorts = ['created_at', 'price', 'title'];
    const validOrders = ['ASC', 'DESC'];
    const sortBy = validSorts.includes(sort) ? sort : 'created_at';
    const orderBy = validOrders.includes(order.toUpperCase()) ? order.toUpperCase() : 'DESC';

    let query = `
      SELECT DISTINCT p.*,
        COALESCE(
          json_agg(
            DISTINCT jsonb_build_object(
              'id', pi.id,
              'url', pi.url,
              'alt', pi.alt,
              'position', pi.position
            )
          ) FILTER (WHERE pi.id IS NOT NULL),
          '[]'
        ) as images,
        COALESCE(
          json_agg(
            DISTINCT jsonb_build_object(
              'id', c.id,
              'name', c.name,
              'slug', c.slug
            )
          ) FILTER (WHERE c.id IS NOT NULL),
          '[]'
        ) as categories
      FROM products p
      LEFT JOIN product_images pi ON p.id = pi.product_id
      LEFT JOIN product_categories pc ON p.id = pc.product_id
      LEFT JOIN categories c ON pc.category_id = c.id
      WHERE 1=1
    `;

    const params = [];
    let paramCount = 1;

    if (search) {
      query += ` AND (p.title ILIKE $${paramCount} OR p.description ILIKE $${paramCount})`;
      params.push(`%${search}%`);
      paramCount++;
    }

    if (category) {
      query += ` AND c.slug = $${paramCount}`;
      params.push(category);
      paramCount++;
    }

    if (minPrice) {
      query += ` AND p.price >= $${paramCount}`;
      params.push(parseFloat(minPrice));
      paramCount++;
    }

    if (maxPrice) {
      query += ` AND p.price <= $${paramCount}`;
      params.push(parseFloat(maxPrice));
      paramCount++;
    }

    if (featured === 'true') {
      query += ` AND p.featured = TRUE`;
    }

    query += `
      GROUP BY p.id
      ORDER BY p.${sortBy} ${orderBy}
      LIMIT $${paramCount} OFFSET $${paramCount + 1}
    `;
    params.push(parseInt(limit), offset);

    const result = await pool.query(query, params);

    // Get total count
    let countQuery = 'SELECT COUNT(DISTINCT p.id) FROM products p';
    const countParams = [];
    let countParamCount = 1;

    if (search || category || minPrice || maxPrice || featured === 'true') {
      countQuery += ' LEFT JOIN product_categories pc ON p.id = pc.product_id';
      countQuery += ' LEFT JOIN categories c ON pc.category_id = c.id';
      countQuery += ' WHERE 1=1';

      if (search) {
        countQuery += ` AND (p.title ILIKE $${countParamCount} OR p.description ILIKE $${countParamCount})`;
        countParams.push(`%${search}%`);
        countParamCount++;
      }

      if (category) {
        countQuery += ` AND c.slug = $${countParamCount}`;
        countParams.push(category);
        countParamCount++;
      }

      if (minPrice) {
        countQuery += ` AND p.price >= $${countParamCount}`;
        countParams.push(parseFloat(minPrice));
        countParamCount++;
      }

      if (maxPrice) {
        countQuery += ` AND p.price <= $${countParamCount}`;
        countParams.push(parseFloat(maxPrice));
        countParamCount++;
      }

      if (featured === 'true') {
        countQuery += ` AND p.featured = TRUE`;
      }
    }

    const countResult = await pool.query(countQuery, countParams);
    const total = parseInt(countResult.rows[0].count);

    res.json({
      products: result.rows,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / parseInt(limit))
      }
    });
  } catch (error) {
    console.error('Get products error:', error);
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});

// Get single product
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const productResult = await pool.query(
      `SELECT p.*,
        COALESCE(
          json_agg(
            DISTINCT jsonb_build_object(
              'id', pi.id,
              'url', pi.url,
              'alt', pi.alt,
              'position', pi.position
            )
          ) FILTER (WHERE pi.id IS NOT NULL),
          '[]'
        ) as images,
        COALESCE(
          json_agg(
            DISTINCT jsonb_build_object(
              'id', c.id,
              'name', c.name,
              'slug', c.slug
            )
          ) FILTER (WHERE c.id IS NOT NULL),
          '[]'
        ) as categories
      FROM products p
      LEFT JOIN product_images pi ON p.id = pi.product_id
      LEFT JOIN product_categories pc ON p.id = pc.product_id
      LEFT JOIN categories c ON pc.category_id = c.id
      WHERE p.id = $1
      GROUP BY p.id`,
      [id]
    );

    if (productResult.rows.length === 0) {
      return res.status(404).json({ error: 'Product not found' });
    }

    res.json({ product: productResult.rows[0] });
  } catch (error) {
    console.error('Get product error:', error);
    res.status(500).json({ error: 'Failed to fetch product' });
  }
});

// Get all categories
router.get('/categories/list', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM categories ORDER BY name');
    res.json({ categories: result.rows });
  } catch (error) {
    console.error('Get categories error:', error);
    res.status(500).json({ error: 'Failed to fetch categories' });
  }
});

export default router;
