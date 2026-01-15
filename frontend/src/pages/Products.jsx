import { useState } from 'react';
import { useQuery } from 'react-query';
import { Link } from 'react-router-dom';
import api from '../utils/api';

const Products = () => {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [sort, setSort] = useState('created_at');
  const [order, setOrder] = useState('DESC');

  const { data: productsData, isLoading } = useQuery(
    ['products', page, search, category, sort, order],
    () => {
      const params = new URLSearchParams({
        page: page.toString(),
        limit: '12',
        sort,
        order,
      });
      if (search) params.append('search', search);
      if (category) params.append('category', category);
      return api.get(`/products?${params}`).then(res => res.data);
    }
  );

  const { data: categoriesData } = useQuery(
    'categories',
    () => api.get('/products/categories/list').then(res => res.data)
  );

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Products</h1>

      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 px-4 py-2 border rounded-lg"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="px-4 py-2 border rounded-lg"
        >
          <option value="">All Categories</option>
          {categoriesData?.categories?.map((cat) => (
            <option key={cat.id} value={cat.slug}>
              {cat.name}
            </option>
          ))}
        </select>
        <select
          value={`${sort}-${order}`}
          onChange={(e) => {
            const [s, o] = e.target.value.split('-');
            setSort(s);
            setOrder(o);
          }}
          className="px-4 py-2 border rounded-lg"
        >
          <option value="created_at-DESC">Newest First</option>
          <option value="created_at-ASC">Oldest First</option>
          <option value="price-ASC">Price: Low to High</option>
          <option value="price-DESC">Price: High to Low</option>
          <option value="title-ASC">Name: A-Z</option>
          <option value="title-DESC">Name: Z-A</option>
        </select>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="bg-white rounded-lg shadow p-4 animate-pulse">
              <div className="bg-gray-200 h-48 rounded mb-4"></div>
              <div className="bg-gray-200 h-4 rounded mb-2"></div>
              <div className="bg-gray-200 h-4 rounded w-2/3"></div>
            </div>
          ))}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
            {productsData?.products?.map((product) => (
              <Link
                key={product.id}
                to={`/products/${product.id}`}
                className="bg-white rounded-lg shadow hover:shadow-lg transition p-4"
              >
                {product.images?.[0] && (
                  <img
                    src={product.images[0].url}
                    alt={product.images[0].alt}
                    className="w-full h-48 object-cover rounded mb-4"
                  />
                )}
                <h3 className="text-lg font-semibold mb-2">{product.title}</h3>
                <p className="text-2xl font-bold text-primary-500">${product.price}</p>
                {product.stock === 0 && (
                  <p className="text-red-500 text-sm mt-2">Out of Stock</p>
                )}
              </Link>
            ))}
          </div>

          {productsData?.pagination && (
            <div className="flex justify-center items-center space-x-4">
              <button
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={page === 1}
                className="px-4 py-2 bg-primary-500 text-white rounded disabled:bg-gray-300"
              >
                Previous
              </button>
              <span>
                Page {productsData.pagination.page} of {productsData.pagination.pages}
              </span>
              <button
                onClick={() => setPage(p => Math.min(productsData.pagination.pages, p + 1))}
                disabled={page === productsData.pagination.pages}
                className="px-4 py-2 bg-primary-500 text-white rounded disabled:bg-gray-300"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Products;
