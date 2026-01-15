# E-Commerce Project Setup Guide

## 📋 Prerequisites

Before starting, ensure you have installed:
- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **PostgreSQL** (v14 or higher) - [Download](https://www.postgresql.org/download/)
- **npm** or **yarn** (comes with Node.js)
- **Git** (optional, for version control)

## 🚀 Quick Setup

### Step 1: Install Dependencies

Open two terminal windows/tabs:

**Terminal 1 - Backend:**
```bash
cd backend
npm install
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm install
```

### Step 2: Database Setup

1. **Start PostgreSQL service** (if not running)
   - Windows: Check Services or use `pg_ctl start`
   - Mac/Linux: `sudo service postgresql start` or `brew services start postgresql`

2. **Create the database:**
```bash
# Using psql command line
psql -U postgres
CREATE DATABASE ecommerce_db;
\q

# Or using createdb command
createdb ecommerce_db
```

### Step 3: Configure Environment Variables

#### Backend Configuration

1. Navigate to `backend` folder
2. Copy `.env.example` to `.env` (if it doesn't exist, create it)
3. Edit `.env` with your settings:

```env
PORT=5000
DATABASE_URL=postgresql://username:password@localhost:5432/ecommerce_db
JWT_SECRET=your-super-secret-jwt-key-min-32-characters-long
JWT_REFRESH_SECRET=your-super-secret-refresh-key-min-32-characters-long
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

**Important Notes:**
- Replace `username` and `password` with your PostgreSQL credentials
- Generate secure random strings for JWT secrets (use: `openssl rand -base64 32`)
- Get Stripe keys from [Stripe Dashboard](https://dashboard.stripe.com/test/apikeys)
- For Gmail, use an [App Password](https://support.google.com/accounts/answer/185833) instead of your regular password

#### Frontend Configuration

1. Navigate to `frontend` folder
2. Copy `.env.example` to `.env` (if it doesn't exist, create it)
3. Edit `.env`:

```env
VITE_API_URL=http://localhost:5000/api
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key
```

### Step 4: Initialize Database

In the backend terminal:
```bash
cd backend
npm run migrate
npm run seed
```

This will:
- Create all database tables
- Seed sample products, categories, and test users

### Step 5: Start the Application

**Terminal 1 - Start Backend:**
```bash
cd backend
npm run dev
```

You should see: `Server running on port 5000`

**Terminal 2 - Start Frontend:**
```bash
cd frontend
npm run dev
```

You should see: `Local: http://localhost:5173`

### Step 6: Access the Application

- **Frontend:** Open http://localhost:5173 in your browser
- **Backend API:** http://localhost:5000/api

## 🧪 Test Accounts

After running the seed script, you can login with:

**Admin Account:**
- Email: `admin@example.com`
- Password: `admin123`

**Regular User Account:**
- Email: `user@example.com`
- Password: `user123`

## 📁 Project Structure

```
ecommerce-app/
├── backend/                 # Node.js + Express API
│   ├── database/          # Database schema and connection
│   ├── middleware/        # Auth middleware
│   ├── routes/            # API routes
│   ├── scripts/           # Migration and seed scripts
│   ├── utils/             # Utility functions
│   ├── server.js          # Main server file
│   └── package.json       # Backend dependencies
│
├── frontend/              # React + Vite application
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── context/       # React context (Auth)
│   │   ├── pages/         # Page components
│   │   ├── utils/         # API utilities
│   │   ├── App.jsx        # Main app component
│   │   └── main.jsx       # Entry point
│   ├── index.html
│   └── package.json       # Frontend dependencies
│
└── README.md              # Main documentation
```

## 🔧 Troubleshooting

### Database Connection Issues

**Error: "Connection refused"**
- Ensure PostgreSQL is running
- Check DATABASE_URL in `.env` matches your PostgreSQL setup
- Verify username/password are correct

**Error: "Database does not exist"**
- Create the database: `createdb ecommerce_db`
- Or use psql: `CREATE DATABASE ecommerce_db;`

### Port Already in Use

**Error: "Port 5000 already in use"**
- Change PORT in backend `.env` to another port (e.g., 5001)
- Update `VITE_API_URL` in frontend `.env` accordingly

**Error: "Port 5173 already in use"**
- Vite will automatically use the next available port
- Or specify a different port in `vite.config.js`

### Email Not Sending

- Verify EMAIL_HOST, EMAIL_PORT, EMAIL_USER, EMAIL_PASS in `.env`
- For Gmail, ensure you're using an App Password, not your regular password
- Check firewall/antivirus isn't blocking the connection

### Stripe Payment Issues

- Ensure you're using test keys (start with `sk_test_` and `pk_test_`)
- Use Stripe test card: `4242 4242 4242 4242` with any future expiry date
- Check Stripe dashboard for error logs

### Module Not Found Errors

- Delete `node_modules` and `package-lock.json`
- Run `npm install` again
- Ensure you're in the correct directory (backend or frontend)

## 📝 Development Commands

### Backend Commands
```bash
cd backend
npm run dev          # Start development server with nodemon
npm start           # Start production server
npm run migrate     # Run database migrations
npm run seed        # Seed database with sample data
npm test            # Run tests
```

### Frontend Commands
```bash
cd frontend
npm run dev         # Start development server
npm run build       # Build for production
npm run preview     # Preview production build
npm test            # Run tests
```

## 🚢 Production Deployment

### Backend Deployment

1. Set `NODE_ENV=production` in `.env`
2. Use a production database (not localhost)
3. Set secure JWT secrets
4. Configure CORS for your frontend domain
5. Deploy to services like:
   - Heroku
   - Railway
   - Render
   - DigitalOcean

### Frontend Deployment

1. Build the app: `npm run build`
2. Deploy `dist/` folder to:
   - Vercel
   - Netlify
   - AWS S3 + CloudFront
   - Any static hosting service

3. Update `VITE_API_URL` to your production backend URL

## 📚 Additional Resources

- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [Stripe Documentation](https://stripe.com/docs)
- [React Documentation](https://react.dev/)
- [Express Documentation](https://expressjs.com/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

## ✅ Verification Checklist

Before considering setup complete, verify:

- [ ] PostgreSQL is running
- [ ] Database `ecommerce_db` exists
- [ ] Backend `.env` is configured
- [ ] Frontend `.env` is configured
- [ ] Dependencies installed in both folders
- [ ] Database migrations ran successfully
- [ ] Database seeded with sample data
- [ ] Backend server starts without errors
- [ ] Frontend server starts without errors
- [ ] Can access frontend at http://localhost:5173
- [ ] Can register a new user
- [ ] Can login with test accounts
- [ ] Can browse products
- [ ] Can add items to cart

## 🆘 Need Help?

If you encounter issues:
1. Check the error messages in the terminal
2. Verify all environment variables are set correctly
3. Ensure all prerequisites are installed
4. Check the Troubleshooting section above
5. Review the README.md for more details
