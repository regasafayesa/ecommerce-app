# ⚡ Quick Install & Run Guide

## Prerequisites

Make sure you have:
- **Node.js** (v18+) installed - [Download here](https://nodejs.org/)
- **PostgreSQL** installed and running
- **npm** (comes with Node.js)

## Installation Steps

### 1. Install Backend Dependencies

```bash
cd backend
npm install
```

### 2. Install Frontend Dependencies

```bash
cd frontend
npm install
```

### 3. Configure Environment

**Backend** - Edit `backend/.env`:
- Set your PostgreSQL connection string
- Generate JWT secrets (run: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`)
- Add Stripe keys (optional for testing)

**Frontend** - Edit `frontend/.env`:
- Set API URL: `VITE_API_URL=http://localhost:5000/api`
- Add Stripe publishable key (optional)

### 4. Create Database

```bash
createdb ecommerce_db
```

Or using psql:
```bash
psql -U postgres
CREATE DATABASE ecommerce_db;
\q
```

### 5. Initialize Database

```bash
cd backend
npm run migrate
npm run seed
```

### 6. Start Backend

```bash
cd backend
npm run dev
```

Keep this terminal open!

### 7. Start Frontend

Open a **new terminal**:

```bash
cd frontend
npm run dev
```

### 8. Open Browser

Go to: **http://localhost:5173**

## Test Accounts

After seeding:
- **Admin:** admin@example.com / admin123
- **User:** user@example.com / user123

## Troubleshooting

**"npm is not recognized"**
→ Install Node.js from nodejs.org

**"Cannot connect to database"**
→ Make sure PostgreSQL is running
→ Check DATABASE_URL in backend/.env

**"Port already in use"**
→ Change PORT in backend/.env

**Stripe errors**
→ Stripe is optional - app works without it for testing

---

For detailed instructions, see **START_APP.md**
