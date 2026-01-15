# E-Commerce Project Setup Script
# This script helps set up the project environment

Write-Host "=== E-Commerce Project Setup ===" -ForegroundColor Green
Write-Host ""

# Check if .env files exist, create if they don't
Write-Host "Setting up environment files..." -ForegroundColor Yellow

# Backend .env
if (-not (Test-Path "backend\.env")) {
    Write-Host "Creating backend/.env file..." -ForegroundColor Cyan
    @"
PORT=5000
DATABASE_URL=postgresql://user:password@localhost:5432/ecommerce_db
JWT_SECRET=change-this-secret-key-min-32-characters-long
JWT_REFRESH_SECRET=change-this-refresh-secret-key-min-32-characters-long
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
"@ | Out-File -FilePath "backend\.env" -Encoding utf8
    Write-Host "✓ Created backend/.env - Please update with your actual values!" -ForegroundColor Green
} else {
    Write-Host "✓ backend/.env already exists" -ForegroundColor Green
}

# Frontend .env
if (-not (Test-Path "frontend\.env")) {
    Write-Host "Creating frontend/.env file..." -ForegroundColor Cyan
    @"
VITE_API_URL=http://localhost:5000/api
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key
"@ | Out-File -FilePath "frontend\.env" -Encoding utf8
    Write-Host "✓ Created frontend/.env - Please update with your Stripe key!" -ForegroundColor Green
} else {
    Write-Host "✓ frontend/.env already exists" -ForegroundColor Green
}

Write-Host ""
Write-Host "=== Next Steps ===" -ForegroundColor Green
Write-Host ""
Write-Host "1. Install dependencies:" -ForegroundColor Yellow
Write-Host "   cd backend && npm install" -ForegroundColor White
Write-Host "   cd frontend && npm install" -ForegroundColor White
Write-Host ""
Write-Host "2. Set up PostgreSQL database:" -ForegroundColor Yellow
Write-Host "   createdb ecommerce_db" -ForegroundColor White
Write-Host "   (or use psql: CREATE DATABASE ecommerce_db;)" -ForegroundColor White
Write-Host ""
Write-Host "3. Update environment variables:" -ForegroundColor Yellow
Write-Host "   - Edit backend/.env with your database credentials" -ForegroundColor White
Write-Host "   - Edit frontend/.env with your Stripe publishable key" -ForegroundColor White
Write-Host ""
Write-Host "4. Initialize database:" -ForegroundColor Yellow
Write-Host "   cd backend && npm run migrate && npm run seed" -ForegroundColor White
Write-Host ""
Write-Host "5. Start the servers:" -ForegroundColor Yellow
Write-Host "   Terminal 1: cd backend && npm run dev" -ForegroundColor White
Write-Host "   Terminal 2: cd frontend && npm run dev" -ForegroundColor White
Write-Host ""
Write-Host "For detailed instructions, see SETUP.md" -ForegroundColor Cyan
Write-Host ""
