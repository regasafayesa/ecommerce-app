import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useQuery } from 'react-query';
import api from '../utils/api';

const Navbar = () => {
  const { user, logout } = useAuth();

  const { data: cartData } = useQuery(
    'cart',
    () => api.get('/cart').then(res => res.data),
    {
      enabled: !!user,
      refetchInterval: 30000,
    }
  );

  const cartItemCount = cartData?.item_count || 0;

  return (
    <nav className="bg-white shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="text-2xl font-bold text-primary-500">
            E-Commerce
          </Link>

          <div className="flex items-center space-x-6">
            <Link to="/products" className="text-gray-700 hover:text-primary-500">
              Products
            </Link>

            {user ? (
              <>
                {user.is_admin && (
                  <Link to="/admin" className="text-gray-700 hover:text-primary-500">
                    Admin
                  </Link>
                )}
                <Link to="/orders" className="text-gray-700 hover:text-primary-500">
                  Orders
                </Link>
                <Link to="/cart" className="relative text-gray-700 hover:text-primary-500">
                  Cart
                  {cartItemCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                      {cartItemCount}
                    </span>
                  )}
                </Link>
                <div className="flex items-center space-x-4">
                  <span className="text-gray-700">{user.name || user.email}</span>
                  <button
                    onClick={logout}
                    className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
                  >
                    Logout
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link to="/login" className="text-gray-700 hover:text-primary-500">
                  Login
                </Link>
                <Link
                  to="/register"
                  className="bg-primary-500 text-white px-4 py-2 rounded hover:bg-primary-600"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
