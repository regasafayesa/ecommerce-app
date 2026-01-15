# 🚀 How to Start the E-Commerce App

## Prerequisites Check

Before starting, ensure you have:
- ✅ Node.js installed (v18+) - Check with: `node --version`
- ✅ npm installed - Check with: `npm --version`
- ✅ PostgreSQL installed and running - Check with: `psql --version`

If Node.js is not installed, download from: https://nodejs.org/

## Step-by-Step Setup

### Step 1: Install Backend Dependencies

Open a terminal/command prompt and run:

```bash
cd "C:\Users\regas\Saved Games\backend"
npm install
```

This will install all backend dependencies. Wait for it to complete.

### Step 2: Install Frontend Dependencies

Open a **new** terminal/command prompt and run:

```bash
cd "C:\Users\regas\Saved Games\frontend"
npm install
```

This will install all frontend dependencies. Wait for it to complete.

### Step 3: Configure Environment Variables

#### Backend Configuration

1. Navigate to `backend` folder
2. Open `.env` file (or create it if it doesn't exist)
3. Update these values:

```env
PORT=5000
DATABASE_URL=postgresql://postgres:yourpassword@localhost:5432/ecommerce_db
JWT_SECRET=your-super-secret-jwt-key-min-32-characters-long-change-this
JWT_REFRESH_SECRET=your-super-secret-refresh-key-min-32-characters-long-change-this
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

**Important:**
- Replace `postgres:yourpassword` with your PostgreSQL username and password
- Generate JWT secrets (you can use: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`)
- For Stripe, get test keys from https://dashboard.stripe.com/test/apikeys
- For email, use Gmail App Password if using Gmail

#### Frontend Configuration

1. Navigate to `frontend` folder
2. Open `.env` file (or create it if it doesn't exist)
3. Update:

```env
VITE_API_URL=http://localhost:5000/api
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key
```

### Step 4: Set Up Database

1. **Start PostgreSQL** (if not running)

2. **Create the database:**

```bash
# Using psql
psql -U postgres
CREATE DATABASE ecommerce_db;
\q

# Or using createdb command
createdb -U postgres ecommerce_db
```

3. **Run migrations:**

```bash
cd "C:\Users\regas\Saved Games\backend"
npm run migrate
```

4. **Seed the database:**

```bash
npm run seed
```

This creates test users and sample products.

### Step 5: Start the Backend Server

In the backend terminal:

```bash
cd "C:\Users\regas\Saved Games\backend"
npm run dev
```

You should see:
```
Server running on port 5000
Environment: development
```

**Keep this terminal open!**

### Step 6: Start the Frontend Server

Open a **new** terminal and run:

```bash
cd "C:\Users\regas\Saved Games\frontend"
npm run dev
```

You should see:
```
VITE v5.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
```

### Step 7: Access the Application

Open your browser and go to:
- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:5000/api/health

## Test the Application

### Test Accounts (after seeding):

1. **Admin Account:**
   - Email: `admin@example.com`
   - Password: `admin123`

2. **Regular User:**
   - Email: `user@example.com`
   - Password: `user123`

### What to Test:

1. ✅ Register a new account
2. ✅ Login with test account
3. ✅ Browse products
4. ✅ View product details
5. ✅ Add items to cart
6. ✅ View cart
7. ✅ Checkout (requires Stripe setup)
8. ✅ View order history
9. ✅ Admin dashboard (login as admin)

## Troubleshooting

### "npm is not recognized"
- Install Node.js from https://nodejs.org/
- Restart your terminal after installation

### "Cannot connect to database"
- Ensure PostgreSQL is running
- Check DATABASE_URL in backend/.env
- Verify database `ecommerce_db` exists

### "Port 5000 already in use"
- Change PORT in backend/.env to another port (e.g., 5001)
- Update VITE_API_URL in frontend/.env accordingly

### "Module not found" errors
- Delete `node_modules` folder
- Delete `package-lock.json`
- Run `npm install` again

### Stripe errors
- Ensure Stripe keys are set in both .env files
- Use test keys (start with `sk_test_` and `pk_test_`)
- For testing without Stripe, you can modify the checkout to skip payment

### Email not working
- Email is optional for basic functionality
- Registration will work but verification emails won't send
- You can manually verify users in the database if needed

## Quick Commands Reference

```bash
# Backend
cd backend
npm install          # Install dependencies
npm run migrate      # Run database migrations
npm run seed         # Seed database
npm run dev          # Start development server

# Frontend
cd frontend
npm install          # Install dependencies
npm run dev          # Start development server
npm run build        # Build for production
```

## Next Steps

Once everything is running:
1. Explore the product catalog
2. Test the shopping cart
3. Try the checkout process
4. Access the admin dashboard
5. Manage products and orders

For more details, see:
- `SETUP.md` - Detailed setup instructions
- `README.md` - Project documentation
- `PROJECT_STRUCTURE.md` - File structure

---

**Need help?** Check the error messages in the terminal and refer to the troubleshooting section above.
