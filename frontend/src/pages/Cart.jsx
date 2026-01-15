import { useQuery, useMutation, useQueryClient } from 'react-query';
import { Link } from 'react-router-dom';
import api from '../utils/api';

const Cart = () => {
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery(
    'cart',
    () => api.get('/cart').then(res => res.data)
  );

  const updateQuantityMutation = useMutation(
    ({ itemId, quantity }) => api.put(`/cart/${itemId}`, { quantity }),
    {
      onSuccess: () => {
        queryClient.invalidateQueries('cart');
      }
    }
  );

  const removeItemMutation = useMutation(
    (itemId) => api.delete(`/cart/${itemId}`),
    {
      onSuccess: () => {
        queryClient.invalidateQueries('cart');
      }
    }
  );

  if (isLoading) {
    return <div className="text-center">Loading cart...</div>;
  }

  if (!data || data.items.length === 0) {
    return (
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-4">Your cart is empty</h2>
        <Link to="/products" className="text-primary-500 hover:underline">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6">Shopping Cart</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
          {data.items.map((item) => (
            <div key={item.id} className="bg-white rounded-lg shadow p-6 mb-4">
              <div className="flex items-center space-x-4">
                {item.images?.[0] && (
                  <img
                    src={item.images[0].url}
                    alt={item.images[0].alt}
                    className="w-24 h-24 object-cover rounded"
                  />
                )}
                <div className="flex-1">
                  <Link
                    to={`/products/${item.product_id}`}
                    className="text-xl font-semibold hover:text-primary-500"
                  >
                    {item.product_title}
                  </Link>
                  <p className="text-gray-600">${item.price}</p>
                  <div className="flex items-center space-x-4 mt-2">
                    <label className="text-sm">Quantity:</label>
                    <input
                      type="number"
                      min="1"
                      max={item.stock}
                      value={item.quantity}
                      onChange={(e) => {
                        const qty = parseInt(e.target.value) || 1;
                        updateQuantityMutation.mutate({ itemId: item.id, quantity: qty });
                      }}
                      className="w-20 px-2 py-1 border rounded"
                    />
                    <button
                      onClick={() => removeItemMutation.mutate(item.id)}
                      className="text-red-500 hover:text-red-700"
                    >
                      Remove
                    </button>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xl font-bold">${item.subtotal.toFixed(2)}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-lg shadow p-6 h-fit">
          <h3 className="text-2xl font-bold mb-4">Order Summary</h3>
          <div className="space-y-2 mb-4">
            <div className="flex justify-between">
              <span>Subtotal:</span>
              <span>${data.total.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping:</span>
              <span>Free</span>
            </div>
            <div className="border-t pt-2 mt-2">
              <div className="flex justify-between text-xl font-bold">
                <span>Total:</span>
                <span>${data.total.toFixed(2)}</span>
              </div>
            </div>
          </div>
          <Link
            to="/checkout"
            className="block w-full bg-primary-500 text-white text-center px-6 py-3 rounded-lg font-semibold hover:bg-primary-600"
          >
            Proceed to Checkout
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Cart;
