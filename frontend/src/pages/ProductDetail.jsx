import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from 'react-query';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [quantity, setQuantity] = useState(1);

  const { data, isLoading } = useQuery(
    ['product', id],
    () => api.get(`/products/${id}`).then(res => res.data)
  );

  const addToCartMutation = useMutation(
    () => api.post('/cart', { product_id: id, quantity }),
    {
      onSuccess: () => {
        queryClient.invalidateQueries('cart');
        alert('Added to cart!');
      },
      onError: (error) => {
        alert(error.response?.data?.error || 'Failed to add to cart');
      }
    }
  );

  const product = data?.product;

  if (isLoading) {
    return <div className="text-center">Loading...</div>;
  }

  if (!product) {
    return <div className="text-center">Product not found</div>;
  }

  const handleAddToCart = () => {
    if (!user) {
      navigate('/login');
      return;
    }
    addToCartMutation.mutate();
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            {product.images?.[0] && (
              <img
                src={product.images[0].url}
                alt={product.images[0].alt}
                className="w-full rounded-lg"
              />
            )}
          </div>
          <div>
            <h1 className="text-4xl font-bold mb-4">{product.title}</h1>
            <p className="text-3xl font-bold text-primary-500 mb-4">${product.price}</p>
            <p className="text-gray-600 mb-6">{product.description}</p>

            <div className="mb-6">
              <p className="text-sm text-gray-500 mb-2">Stock: {product.stock}</p>
              {product.categories?.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {product.categories.map((cat) => (
                    <span
                      key={cat.id}
                      className="bg-gray-200 px-3 py-1 rounded-full text-sm"
                    >
                      {cat.name}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {product.stock > 0 ? (
              <div>
                <div className="flex items-center space-x-4 mb-4">
                  <label className="font-semibold">Quantity:</label>
                  <input
                    type="number"
                    min="1"
                    max={product.stock}
                    value={quantity}
                    onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                    className="w-20 px-3 py-2 border rounded"
                  />
                </div>
                <button
                  onClick={handleAddToCart}
                  disabled={addToCartMutation.isLoading}
                  className="w-full bg-primary-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-600 disabled:bg-gray-400"
                >
                  {addToCartMutation.isLoading ? 'Adding...' : 'Add to Cart'}
                </button>
              </div>
            ) : (
              <button
                disabled
                className="w-full bg-gray-400 text-white px-6 py-3 rounded-lg font-semibold cursor-not-allowed"
              >
                Out of Stock
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
