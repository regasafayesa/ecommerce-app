# 🚀 Quick Start Guide

## One-Command Setup (After Prerequisites)

### Step 1: Install Dependencies

Open two terminals:

**Terminal 1:**
```bash
cd backend
npm install
```

**Terminal 2:**
```bash
cd frontend
npm install
```

### Step 2: Configure Environment

1. **Backend** - Edit `backend/.env`:
   - Update `DATABASE_URL` with your PostgreSQL credentials
   - Generate JWT secrets (use: `openssl rand -base64 32`)
   - Add your Stripe keys from [Stripe Dashboard](https://dashboard.stripe.com/test/apikeys)
   - Configure email settings (for Gmail, use App Password)

2. **Frontend** - Edit `frontend/.env`:
   - Add your Stripe publishable key

### Step 3: Database Setup

```bash
# Create database
createdb ecommerce_db

# Or using psql:
psql -U postgres
CREATE DATABASE ecommerce_db;
\q
```

### Step 4: Initialize Database

```bash
cd backend
npm run migrate
npm run seed
```

### Step 5: Start Servers

**Terminal 1 (Backend):**
```bash
cd backend
npm run dev
```

**Terminal 2 (Frontend):**
```bash
cd frontend
npm run dev
```

### Step 6: Access Application

- Frontend: http://localhost:5173
- Backend API: http://localhost:5000/api

### Test Accounts

After seeding:
- **Admin:** admin@example.com / admin123
- **User:** user@example.com / user123

---

**For detailed instructions, see [SETUP.md](SETUP.md)**
