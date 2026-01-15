import { useParams } from 'react-router-dom';
import { useQuery } from 'react-query';
import api from '../utils/api';

const OrderDetail = () => {
  const { id } = useParams();

  const { data, isLoading } = useQuery(
    ['order', id],
    () => api.get(`/orders/${id}`).then(res => res.data)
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
    return <div className="text-center">Loading order...</div>;
  }

  const order = data?.order;

  if (!order) {
    return <div className="text-center">Order not found</div>;
  }

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold mb-6">Order Details</h2>

      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <div className="flex justify-between items-center mb-4">
          <div>
            <p className="text-sm text-gray-500">Order #{order.id.substring(0, 8)}</p>
            <p className="text-lg font-semibold">
              Placed on {new Date(order.created_at).toLocaleDateString()}
            </p>
          </div>
          <span className={`px-4 py-2 rounded-full text-sm font-semibold ${getStatusColor(order.status)}`}>
            {order.status}
          </span>
        </div>

        <div className="border-t pt-4">
          <h3 className="font-semibold mb-2">Shipping Address</h3>
          <p className="text-gray-600">
            {typeof order.shipping_address === 'string' 
              ? JSON.parse(order.shipping_address).line1 
              : order.shipping_address?.line1}
            <br />
            {typeof order.shipping_address === 'string'
              ? `${JSON.parse(order.shipping_address).city}, ${JSON.parse(order.shipping_address).state} ${JSON.parse(order.shipping_address).postal_code}`
              : `${order.shipping_address?.city}, ${order.shipping_address?.state} ${order.shipping_address?.postal_code}`}
          </p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-xl font-bold mb-4">Order Items</h3>
        <div className="space-y-4">
          {order.items?.map((item) => (
            <div key={item.id} className="flex justify-between items-center border-b pb-4">
              <div>
                <p className="font-semibold">{item.product_title}</p>
                <p className="text-gray-600">Quantity: {item.quantity}</p>
                <p className="text-gray-600">Price: ${item.product_price}</p>
              </div>
              <p className="text-xl font-bold">${item.subtotal.toFixed(2)}</p>
            </div>
          ))}
        </div>

        <div className="border-t pt-4 mt-4">
          <div className="flex justify-between text-2xl font-bold">
            <span>Total:</span>
            <span>${order.total}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetail;
