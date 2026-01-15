import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from 'react-query';
import { loadStripe } from '@stripe/stripe-js';
import {
  Elements,
  CardElement,
  useStripe,
  useElements
} from '@stripe/react-stripe-js';
import api from '../utils/api';

const stripeKey = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY;
const stripePromise = stripeKey && stripeKey.startsWith('pk_') 
  ? loadStripe(stripeKey) 
  : null;

const CheckoutForm = () => {
  const stripe = useStripe();
  const elements = useElements();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [addresses, setAddresses] = useState({
    shipping: {
      line1: '',
      city: '',
      postal_code: '',
      country: 'US',
      state: ''
    },
    billing: {
      line1: '',
      city: '',
      postal_code: '',
      country: 'US',
      state: ''
    }
  });

  const { data: cartData } = useQuery(
    'cart',
    () => api.get('/cart').then(res => res.data)
  );

  const checkoutMutation = useMutation(
    async (paymentMethodId) => {
      return api.post('/orders/checkout', {
        shipping_address: addresses.shipping,
        billing_address: addresses.billing,
        payment_method_id: paymentMethodId
      });
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries('cart');
        queryClient.invalidateQueries('orders');
        navigate('/orders');
      },
      onError: (error) => {
        setError(error.response?.data?.error || 'Checkout failed');
        setLoading(false);
      }
    }
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    setLoading(true);

    try {
      let paymentMethodId = null;

      // Only process Stripe payment if Stripe is configured
      if (stripe && elements) {
        const cardElement = elements.getElement(CardElement);
        if (cardElement) {
          const { paymentMethod, error: pmError } = await stripe.createPaymentMethod({
            type: 'card',
            card: cardElement,
          });

          if (pmError) {
            setError(pmError.message);
            setLoading(false);
            return;
          }

          paymentMethodId = paymentMethod.id;
        }
      }

      // Proceed with checkout (will use test payment if Stripe not configured)
      checkoutMutation.mutate(paymentMethodId);
    } catch (err) {
      setError('An error occurred: ' + err.message);
      setLoading(false);
    }
  };

  if (!cartData || cartData.items.length === 0) {
    return (
      <div className="text-center">
        <p>Your cart is empty</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-4xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-xl font-bold mb-4">Shipping Address</h3>
          <div className="space-y-4">
            <input
              type="text"
              placeholder="Address Line 1"
              value={addresses.shipping.line1}
              onChange={(e) => setAddresses({
                ...addresses,
                shipping: { ...addresses.shipping, line1: e.target.value }
              })}
              required
              className="w-full px-4 py-2 border rounded"
            />
            <input
              type="text"
              placeholder="City"
              value={addresses.shipping.city}
              onChange={(e) => setAddresses({
                ...addresses,
                shipping: { ...addresses.shipping, city: e.target.value }
              })}
              required
              className="w-full px-4 py-2 border rounded"
            />
            <input
              type="text"
              placeholder="State"
              value={addresses.shipping.state}
              onChange={(e) => setAddresses({
                ...addresses,
                shipping: { ...addresses.shipping, state: e.target.value }
              })}
              required
              className="w-full px-4 py-2 border rounded"
            />
            <input
              type="text"
              placeholder="Postal Code"
              value={addresses.shipping.postal_code}
              onChange={(e) => setAddresses({
                ...addresses,
                shipping: { ...addresses.shipping, postal_code: e.target.value }
              })}
              required
              className="w-full px-4 py-2 border rounded"
            />
            <input
              type="text"
              placeholder="Country"
              value={addresses.shipping.country}
              onChange={(e) => setAddresses({
                ...addresses,
                shipping: { ...addresses.shipping, country: e.target.value }
              })}
              required
              className="w-full px-4 py-2 border rounded"
            />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-xl font-bold mb-4">Billing Address</h3>
          <div className="space-y-4">
            <input
              type="text"
              placeholder="Address Line 1"
              value={addresses.billing.line1}
              onChange={(e) => setAddresses({
                ...addresses,
                billing: { ...addresses.billing, line1: e.target.value }
              })}
              required
              className="w-full px-4 py-2 border rounded"
            />
            <input
              type="text"
              placeholder="City"
              value={addresses.billing.city}
              onChange={(e) => setAddresses({
                ...addresses,
                billing: { ...addresses.billing, city: e.target.value }
              })}
              required
              className="w-full px-4 py-2 border rounded"
            />
            <input
              type="text"
              placeholder="State"
              value={addresses.billing.state}
              onChange={(e) => setAddresses({
                ...addresses,
                billing: { ...addresses.billing, state: e.target.value }
              })}
              required
              className="w-full px-4 py-2 border rounded"
            />
            <input
              type="text"
              placeholder="Postal Code"
              value={addresses.billing.postal_code}
              onChange={(e) => setAddresses({
                ...addresses,
                billing: { ...addresses.billing, postal_code: e.target.value }
              })}
              required
              className="w-full px-4 py-2 border rounded"
            />
            <input
              type="text"
              placeholder="Country"
              value={addresses.billing.country}
              onChange={(e) => setAddresses({
                ...addresses,
                billing: { ...addresses.billing, country: e.target.value }
              })}
              required
              className="w-full px-4 py-2 border rounded"
            />
          </div>
        </div>
      </div>

      {stripe && (
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h3 className="text-xl font-bold mb-4">Payment Information</h3>
          <div className="border rounded p-4">
            <CardElement
              options={{
                style: {
                  base: {
                    fontSize: '16px',
                    color: '#424770',
                    '::placeholder': {
                      color: '#aab7c4',
                    },
                  },
                },
              }}
            />
          </div>
        </div>
      )}
      
      {!stripe && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
          <p className="text-yellow-800">
            <strong>Note:</strong> Stripe is not configured. Orders will be created with test payment.
            To enable real payments, add your Stripe publishable key to frontend/.env
          </p>
        </div>
      )}

      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-xl font-bold mb-4">Order Summary</h3>
        <div className="space-y-2 mb-4">
          {cartData.items.map((item) => (
            <div key={item.id} className="flex justify-between">
              <span>{item.product_title} x {item.quantity}</span>
              <span>${item.subtotal.toFixed(2)}</span>
            </div>
          ))}
          <div className="border-t pt-2 mt-2">
            <div className="flex justify-between text-xl font-bold">
              <span>Total:</span>
              <span>${cartData.total.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading || !stripe}
          className="w-full bg-primary-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-600 disabled:bg-gray-400"
        >
          {loading ? 'Processing...' : `Pay $${cartData.total.toFixed(2)}`}
        </button>
      </div>
    </form>
  );
};

const Checkout = () => {
  return (
    <div>
      <h2 className="text-3xl font-bold mb-6">Checkout</h2>
      <Elements stripe={stripePromise}>
        <CheckoutForm />
      </Elements>
    </div>
  );
};

export default Checkout;
