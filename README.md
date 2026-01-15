# E-Commerce Web Application

A full-stack e-commerce platform for electronics with secure authentication, product catalog, shopping cart, Stripe payment integration, and admin dashboard.

## Tech Stack

- **Frontend**: React + Vite + Tailwind CSS
- **Backend**: Node.js + Express + PostgreSQL
- **Authentication**: JWT (access + refresh tokens)
- **Payments**: Stripe
- **Database**: PostgreSQL

## Project Structure

```
ecommerce-app/
├── backend/          # Node.js + Express API
├── frontend/         # React + Vite application
└── README.md
```

## Prerequisites

- Node.js (v18+)
- PostgreSQL (v14+)
- npm or yarn

## Quick Start

### Prerequisites

- Node.js (v18 or higher)
- PostgreSQL (v14 or higher)
- npm or yarn package manager
- Stripe account (for payment processing)
- Email account (for sending verification emails)

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
   - Copy `.env.example` to `.env`
   - Update the values with your actual configuration:
```env
PORT=5000
DATABASE_URL=postgresql://user:password@localhost:5432/ecommerce_db
JWT_SECRET=your-super-secret-jwt-key-change-this
JWT_REFRESH_SECRET=your-super-secret-refresh-key-change-this
JWT_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
FRONTEND_URL=http://localhost:5173
NODE_ENV=development
```

4. Create PostgreSQL database:
```bash
createdb ecommerce_db
# Or using psql:
# psql -U postgres
# CREATE DATABASE ecommerce_db;
```

5. Run database migrations:
```bash
npm run migrate
```

6. Seed the database with sample data:
```bash
npm run seed
```

7. Start the development server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
   - Copy `.env.example` to `.env`
   - Update with your Stripe publishable key:
```env
VITE_API_URL=http://localhost:5000/api
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key
```

4. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:5173`

### Default Test Accounts

After running the seed script, you can use these accounts:

**Admin Account:**
- Email: `admin@example.com`
- Password: `admin123`

**Regular User Account:**
- Email: `user@example.com`
- Password: `user123`

**Note:** For email verification to work, you need to configure your email settings in the backend `.env` file. For Gmail, you'll need to use an [App Password](https://support.google.com/accounts/answer/185833) instead of your regular password.

## Features

### User Features
- ✅ User registration with email verification
- ✅ Secure login with JWT authentication
- ✅ Password reset via email
- ✅ Product browsing with search and filters
- ✅ Shopping cart (persisted for logged-in users)
- ✅ Secure checkout with Stripe
- ✅ Order history and tracking

### Admin Features
- ✅ Product management (CRUD)
- ✅ Inventory management
- ✅ Order management and status updates
- ✅ Admin dashboard

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/verify/:token` - Verify email
- `POST /api/auth/forgot-password` - Request password reset
- `POST /api/auth/reset-password` - Reset password
- `POST /api/auth/refresh` - Refresh access token

### Products
- `GET /api/products` - List products (with pagination, search, filters)
- `GET /api/products/:id` - Get product details
- `GET /api/categories` - Get all categories

### Cart
- `GET /api/cart` - Get user cart
- `POST /api/cart` - Add item to cart
- `PUT /api/cart/:itemId` - Update cart item
- `DELETE /api/cart/:itemId` - Remove item from cart

### Orders
- `POST /api/checkout` - Create order and process payment
- `GET /api/orders` - Get user orders
- `GET /api/orders/:id` - Get order details

### Admin
- `GET /api/admin/products` - Get all products (admin)
- `POST /api/admin/products` - Create product (admin)
- `PUT /api/admin/products/:id` - Update product (admin)
- `DELETE /api/admin/products/:id` - Delete product (admin)
- `GET /api/admin/orders` - Get all orders (admin)
- `PUT /api/admin/orders/:id/status` - Update order status (admin)

## Testing

Run backend tests:
```bash
cd backend
npm test
```

Run frontend tests:
```bash
cd frontend
npm test
```

## Security Features

- Password hashing with bcrypt
- JWT token-based authentication
- Input validation and sanitization
- SQL injection prevention (parameterized queries)
- CORS configuration
- Rate limiting on auth endpoints
- Secure cookie settings

## Deployment

See deployment instructions in `backend/DEPLOY.md` and `frontend/DEPLOY.md`

## License

MIT
