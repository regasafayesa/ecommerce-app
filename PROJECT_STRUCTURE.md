# E-Commerce Project Structure

## Complete File Tree

```
ecommerce-app/
│
├── README.md                    # Main project documentation
├── SETUP.md                     # Detailed setup instructions
├── PROJECT_STRUCTURE.md         # This file
├── .gitignore                   # Git ignore rules
│
├── backend/                     # Backend API Server
│   ├── package.json            # Backend dependencies
│   ├── server.js                # Main Express server
│   ├── .env.example            # Environment variables template
│   ├── .gitignore              # Backend git ignore
│   │
│   ├── database/               # Database related files
│   │   ├── connection.js       # PostgreSQL connection pool
│   │   └── schema.sql          # Database schema (tables, indexes)
│   │
│   ├── middleware/             # Express middleware
│   │   └── auth.js             # Authentication & authorization middleware
│   │
│   ├── routes/                 # API route handlers
│   │   ├── auth.js             # Authentication routes (register, login, etc.)
│   │   ├── products.js         # Product routes (list, detail, categories)
│   │   ├── cart.js             # Shopping cart routes
│   │   ├── orders.js           # Order routes (checkout, history)
│   │   └── admin.js            # Admin routes (product/order management)
│   │
│   ├── scripts/                # Utility scripts
│   │   ├── migrate.js          # Database migration script
│   │   └── seed.js             # Database seeding script
│   │
│   └── utils/                  # Utility functions
│       ├── jwt.js              # JWT token generation/verification
│       ├── email.js            # Email sending functions
│       └── validation.js       # Input validation rules
│
└── frontend/                   # React Frontend Application
    ├── package.json            # Frontend dependencies
    ├── vite.config.js          # Vite configuration
    ├── tailwind.config.js      # Tailwind CSS configuration
    ├── postcss.config.js       # PostCSS configuration
    ├── index.html              # HTML entry point
    ├── .env.example            # Frontend environment variables template
    ├── .gitignore              # Frontend git ignore
    │
    └── src/                    # Source code
        ├── main.jsx            # React entry point
        ├── App.jsx             # Main app component with routing
        ├── index.css           # Global styles (Tailwind imports)
        │
        ├── components/         # Reusable React components
        │   ├── Navbar.jsx      # Navigation bar component
        │   └── ProtectedRoute.jsx  # Route protection component
        │
        ├── context/            # React Context providers
        │   └── AuthContext.jsx # Authentication context
        │
        ├── pages/              # Page components
        │   ├── Home.jsx        # Homepage
        │   ├── Products.jsx    # Product listing page
        │   ├── ProductDetail.jsx  # Product detail page
        │   ├── Cart.jsx        # Shopping cart page
        │   ├── Checkout.jsx    # Checkout page (Stripe)
        │   ├── Login.jsx       # Login page
        │   ├── Register.jsx   # Registration page
        │   ├── VerifyEmail.jsx # Email verification page
        │   ├── ForgotPassword.jsx  # Forgot password page
        │   ├── ResetPassword.jsx  # Password reset page
        │   ├── Orders.jsx      # Order history page
        │   ├── OrderDetail.jsx # Order details page
        │   ├── AdminDashboard.jsx  # Admin dashboard
        │   ├── AdminProducts.jsx   # Admin product management
        │   └── AdminOrders.jsx    # Admin order management
        │
        └── utils/              # Utility functions
            └── api.js          # Axios API client with interceptors
```

## Key Features by File

### Backend

**server.js**
- Express app setup
- Middleware configuration (CORS, JSON parsing, rate limiting)
- Route mounting
- Error handling
- Server startup

**routes/auth.js**
- POST `/api/auth/register` - User registration
- GET `/api/auth/verify/:token` - Email verification
- POST `/api/auth/login` - User login
- POST `/api/auth/refresh` - Token refresh
- POST `/api/auth/forgot-password` - Password reset request
- POST `/api/auth/reset-password` - Password reset
- GET `/api/auth/me` - Get current user

**routes/products.js**
- GET `/api/products` - List products (with filters, search, pagination)
- GET `/api/products/:id` - Get product details
- GET `/api/products/categories/list` - Get all categories

**routes/cart.js**
- GET `/api/cart` - Get user cart
- POST `/api/cart` - Add item to cart
- PUT `/api/cart/:itemId` - Update cart item
- DELETE `/api/cart/:itemId` - Remove item from cart
- DELETE `/api/cart` - Clear cart

**routes/orders.js**
- POST `/api/orders/checkout` - Create order and process payment
- GET `/api/orders` - Get user orders
- GET `/api/orders/:id` - Get order details

**routes/admin.js**
- GET `/api/admin/products` - List all products (admin)
- POST `/api/admin/products` - Create product (admin)
- PUT `/api/admin/products/:id` - Update product (admin)
- DELETE `/api/admin/products/:id` - Delete product (admin)
- GET `/api/admin/orders` - List all orders (admin)
- PUT `/api/admin/orders/:id/status` - Update order status (admin)

### Frontend

**App.jsx**
- React Router setup
- Stripe Elements provider
- Auth context provider
- Route definitions with protection

**context/AuthContext.jsx**
- User authentication state
- Login/logout functions
- Token management
- User session persistence

**utils/api.js**
- Axios instance with base URL
- Request interceptor (adds auth token)
- Response interceptor (handles token refresh)
- Error handling

**pages/Checkout.jsx**
- Stripe payment form
- Address collection
- Order submission
- Payment processing

## Database Schema

**users**
- id, email, password_hash, name, is_admin, is_verified
- verification_token, reset_password_token

**products**
- id, title, slug, description, price, sku, stock, featured

**categories**
- id, name, slug, description

**product_categories**
- product_id, category_id (junction table)

**product_images**
- id, product_id, url, alt, position

**cart_items**
- id, user_id, product_id, quantity

**orders**
- id, user_id, status, total, shipping_address, billing_address
- payment_id, payment_status

**order_items**
- id, order_id, product_id, product_title, product_price, quantity, subtotal

## Environment Variables

### Backend (.env)
- PORT
- DATABASE_URL
- JWT_SECRET
- JWT_REFRESH_SECRET
- STRIPE_SECRET_KEY
- STRIPE_PUBLISHABLE_KEY
- EMAIL_HOST, EMAIL_PORT, EMAIL_USER, EMAIL_PASS
- FRONTEND_URL
- NODE_ENV

### Frontend (.env)
- VITE_API_URL
- VITE_STRIPE_PUBLISHABLE_KEY

## Technology Stack

**Backend:**
- Node.js + Express
- PostgreSQL
- JWT (jsonwebtoken)
- bcrypt (password hashing)
- Stripe (payments)
- Nodemailer (emails)
- express-validator (validation)
- express-rate-limit (rate limiting)

**Frontend:**
- React 18
- Vite
- React Router
- React Query
- Tailwind CSS
- Stripe.js
- Axios

## Security Features

- Password hashing (bcrypt)
- JWT token authentication
- Refresh token rotation
- Rate limiting on auth endpoints
- Input validation and sanitization
- SQL injection prevention (parameterized queries)
- CORS configuration
- Secure cookie settings
- Email verification
- Password reset tokens with expiration
