import { Link } from 'react-router-dom';
import { useQuery } from 'react-query';
import api from '../utils/api';

const AdminDashboard = () => {
  const { data: ordersData } = useQuery(
    'admin-orders',
    () => api.get('/admin/orders?limit=5').then(res => res.data)
  );

  const { data: productsData } = useQuery(
    'admin-products',
    () => api.get('/admin/products?limit=5').then(res => res.data)
  );

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6">Admin Dashboard</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <Link
          to="/admin/products"
          className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition"
        >
          <h3 className="text-2xl font-bold mb-2">Products</h3>
          <p className="text-gray-600">Manage your product catalog</p>
        </Link>

        <Link
          to="/admin/orders"
          className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition"
        >
          <h3 className="text-2xl font-bold mb-2">Orders</h3>
          <p className="text-gray-600">View and manage orders</p>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-xl font-bold mb-4">Recent Orders</h3>
          {ordersData?.orders?.length > 0 ? (
            <div className="space-y-2">
              {ordersData.orders.map((order) => (
                <div key={order.id} className="border-b pb-2">
                  <p className="font-semibold">Order #{order.id.substring(0, 8)}</p>
                  <p className="text-gray-600">${order.total} - {order.status}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-600">No recent orders</p>
          )}
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-xl font-bold mb-4">Recent Products</h3>
          {productsData?.products?.length > 0 ? (
            <div className="space-y-2">
              {productsData.products.map((product) => (
                <div key={product.id} className="border-b pb-2">
                  <p className="font-semibold">{product.title}</p>
                  <p className="text-gray-600">${product.price} - Stock: {product.stock}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-600">No products</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
