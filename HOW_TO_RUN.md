# 🎯 How to Run the E-Commerce App

## Quick Start (Windows)

### Option 1: Using Batch Scripts (Easiest)

1. **Install Backend:**
   - Double-click `install-backend.bat`
   - Wait for installation to complete

2. **Install Frontend:**
   - Double-click `install-frontend.bat`
   - Wait for installation to complete

3. **Configure Environment:**
   - Edit `backend/.env` with your database settings
   - Edit `frontend/.env` with your API URL

4. **Set Up Database:**
   ```bash
   createdb ecommerce_db
   cd backend
   npm run migrate
   npm run seed
   ```

5. **Start Backend:**
   - Double-click `start-backend.bat`
   - Keep the window open

6. **Start Frontend:**
   - Double-click `start-frontend.bat`
   - Opens in new window

7. **Open Browser:**
   - Go to: http://localhost:5173

### Option 2: Manual Commands

#### Step 1: Install Dependencies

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

#### Step 2: Configure Environment

Edit `backend/.env`:
```env
DATABASE_URL=postgresql://postgres:yourpassword@localhost:5432/ecommerce_db
JWT_SECRET=your-secret-key-here
JWT_REFRESH_SECRET=your-refresh-secret-here
```

Edit `frontend/.env`:
```env
VITE_API_URL=http://localhost:5000/api
```

#### Step 3: Database Setup

```bash
# Create database
createdb ecommerce_db

# Run migrations
cd backend
npm run migrate

# Seed data
npm run seed
```

#### Step 4: Start Servers

**Terminal 1:**
```bash
cd backend
npm run dev
```

**Terminal 2:**
```bash
cd frontend
npm run dev
```

#### Step 5: Access App

Open browser: **http://localhost:5173**

## Test Accounts

After running `npm run seed`:
- **Admin:** admin@example.com / admin123
- **User:** user@example.com / user123

## What You Can Do

✅ Register new accounts
✅ Browse products
✅ Add to cart
✅ Checkout (with or without Stripe)
✅ View order history
✅ Admin dashboard (as admin)
✅ Manage products (as admin)
✅ Manage orders (as admin)

## Common Issues

### "npm is not recognized"
**Solution:** Install Node.js from https://nodejs.org/

### "Cannot connect to database"
**Solution:** 
- Ensure PostgreSQL is running
- Check DATABASE_URL in backend/.env
- Verify database exists: `psql -l | grep ecommerce_db`

### "Port 5000 already in use"
**Solution:** Change PORT in backend/.env to 5001

### "Module not found"
**Solution:**
```bash
# Delete and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Stripe Errors
**Solution:** Stripe is optional. The app works without it for testing. Just leave the keys empty or use test keys.

## File Structure

```
project/
├── backend/              # Backend API
│   ├── .env            # Backend config (edit this)
│   ├── server.js       # Main server
│   └── ...
├── frontend/            # React app
│   ├── .env            # Frontend config (edit this)
│   └── ...
├── install-backend.bat  # Install backend deps
├── install-frontend.bat  # Install frontend deps
├── start-backend.bat    # Start backend server
└── start-frontend.bat   # Start frontend server
```

## Next Steps After Running

1. **Register a new account** - Test the registration flow
2. **Browse products** - See the product catalog
3. **Add to cart** - Test shopping cart
4. **Checkout** - Complete an order
5. **Admin panel** - Login as admin to manage products

## Need More Help?

- See `START_APP.md` for detailed setup
- See `SETUP.md` for troubleshooting
- See `README.md` for full documentation

---

**Ready to go!** Follow the steps above and your app will be running in minutes! 🚀
