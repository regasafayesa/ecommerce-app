import { useQuery } from 'react-query';
import { Link } from 'react-router-dom';
import api from '../utils/api';

const Orders = () => {
  const { data, isLoading } = useQuery(
    'orders',
    () => api.get('/orders').then(res => res.data)
  );

  const getStatusColor = (status) => {
    const colors = {
      pending: 'bg-yellow-100 text-yellow-800',
      processing: 'bg-blue-100 text-blue-800',
      shipped: 'bg-purple-100 text-purple-800',
      delivered: 'bg-green-100 text-green-800',
      cancelled: 'bg-red-100 text-red-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  if (isLoading) {
    return <div className="text-center">Loading orders...</div>;
  }

  if (!data || data.orders.length === 0) {
    return (
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-4">No orders yet</h2>
        <Link to="/products" className="text-primary-500 hover:underline">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6">My Orders</h2>

      <div className="space-y-4">
        {data.orders.map((order) => (
          <Link
            key={order.id}
            to={`/orders/${order.id}`}
            className="block bg-white rounded-lg shadow p-6 hover:shadow-lg transition"
          >
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-gray-500">Order #{order.id.substring(0, 8)}</p>
                <p className="text-lg font-semibold">
                  {new Date(order.created_at).toLocaleDateString()}
                </p>
                <p className="text-gray-600">
                  {order.items?.length || 0} item(s)
                </p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold">${order.total}</p>
                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(order.status)}`}>
                  {order.status}
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Orders;
