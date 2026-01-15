# E-Commerce App Verification Script
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "E-Commerce App Status Check" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

$issues = @()
$warnings = @()

# Check Node.js
Write-Host "Checking Node.js..." -ForegroundColor Yellow
try {
    $nodeVersion = node --version 2>$null
    if ($nodeVersion) {
        Write-Host "  [OK] Node.js installed: $nodeVersion" -ForegroundColor Green
    } else {
        $issues += "Node.js is NOT installed"
        Write-Host "  [ERROR] Node.js is NOT installed" -ForegroundColor Red
    }
} catch {
    $issues += "Node.js is NOT installed"
    Write-Host "  [ERROR] Node.js is NOT installed" -ForegroundColor Red
}

# Check npm
Write-Host "Checking npm..." -ForegroundColor Yellow
try {
    $npmVersion = npm --version 2>$null
    if ($npmVersion) {
        Write-Host "  [OK] npm installed: $npmVersion" -ForegroundColor Green
    } else {
        $issues += "npm is NOT installed"
        Write-Host "  [ERROR] npm is NOT installed" -ForegroundColor Red
    }
} catch {
    $issues += "npm is NOT installed"
    Write-Host "  [ERROR] npm is NOT installed" -ForegroundColor Red
}

# Check PostgreSQL
Write-Host "Checking PostgreSQL..." -ForegroundColor Yellow
try {
    $psqlVersion = psql --version 2>$null
    if ($psqlVersion) {
        Write-Host "  [OK] PostgreSQL installed" -ForegroundColor Green
    } else {
        $warnings += "PostgreSQL not found in PATH (may still be installed)"
        Write-Host "  [WARNING] PostgreSQL not found in PATH" -ForegroundColor Yellow
    }
} catch {
    $warnings += "PostgreSQL not found in PATH (may still be installed)"
    Write-Host "  [WARNING] PostgreSQL not found in PATH" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "Checking Backend..." -ForegroundColor Cyan

# Check backend files
$backendPath = "backend"
if (Test-Path $backendPath) {
    Write-Host "  [OK] Backend folder exists" -ForegroundColor Green
    
    if (Test-Path "$backendPath\package.json") {
        Write-Host "  [OK] package.json exists" -ForegroundColor Green
    } else {
        $issues += "Backend package.json missing"
        Write-Host "  [ERROR] package.json missing" -ForegroundColor Red
    }
    
    if (Test-Path "$backendPath\server.js") {
        Write-Host "  [OK] server.js exists" -ForegroundColor Green
    } else {
        $issues += "Backend server.js missing"
        Write-Host "  [ERROR] server.js missing" -ForegroundColor Red
    }
    
    if (Test-Path "$backendPath\.env") {
        Write-Host "  [OK] .env file exists" -ForegroundColor Green
    } else {
        $warnings += "Backend .env file missing (will use defaults)"
        Write-Host "  [WARNING] .env file missing" -ForegroundColor Yellow
    }
    
    if (Test-Path "$backendPath\node_modules") {
        Write-Host "  [OK] node_modules exists (dependencies installed)" -ForegroundColor Green
    } else {
        $issues += "Backend dependencies NOT installed - run: cd backend && npm install"
        Write-Host "  [ERROR] node_modules missing - run: npm install" -ForegroundColor Red
    }
} else {
    $issues += "Backend folder missing"
    Write-Host "  [ERROR] Backend folder missing" -ForegroundColor Red
}

Write-Host ""
Write-Host "Checking Frontend..." -ForegroundColor Cyan

# Check frontend files
$frontendPath = "frontend"
if (Test-Path $frontendPath) {
    Write-Host "  [OK] Frontend folder exists" -ForegroundColor Green
    
    if (Test-Path "$frontendPath\package.json") {
        Write-Host "  [OK] package.json exists" -ForegroundColor Green
    } else {
        $issues += "Frontend package.json missing"
        Write-Host "  [ERROR] package.json missing" -ForegroundColor Red
    }
    
    if (Test-Path "$frontendPath\src\App.jsx") {
        Write-Host "  [OK] App.jsx exists" -ForegroundColor Green
    } else {
        $issues += "Frontend App.jsx missing"
        Write-Host "  [ERROR] App.jsx missing" -ForegroundColor Red
    }
    
    if (Test-Path "$frontendPath\.env") {
        Write-Host "  [OK] .env file exists" -ForegroundColor Green
    } else {
        $warnings += "Frontend .env file missing (will use defaults)"
        Write-Host "  [WARNING] .env file missing" -ForegroundColor Yellow
    }
    
    if (Test-Path "$frontendPath\node_modules") {
        Write-Host "  [OK] node_modules exists (dependencies installed)" -ForegroundColor Green
    } else {
        $issues += "Frontend dependencies NOT installed - run: cd frontend && npm install"
        Write-Host "  [ERROR] node_modules missing - run: npm install" -ForegroundColor Red
    }
} else {
    $issues += "Frontend folder missing"
    Write-Host "  [ERROR] Frontend folder missing" -ForegroundColor Red
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Summary" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan

if ($issues.Count -eq 0) {
    Write-Host ""
    Write-Host "[SUCCESS] All critical checks passed!" -ForegroundColor Green
    Write-Host "The app is ready to run!" -ForegroundColor Green
    Write-Host ""
    Write-Host "Next steps:" -ForegroundColor Yellow
    Write-Host "1. Configure backend/.env with database settings" -ForegroundColor White
    Write-Host "2. Create database: createdb ecommerce_db" -ForegroundColor White
    Write-Host "3. Run migrations: cd backend && npm run migrate" -ForegroundColor White
    Write-Host "4. Seed database: cd backend && npm run seed" -ForegroundColor White
    Write-Host "5. Start backend: cd backend && npm run dev" -ForegroundColor White
    Write-Host "6. Start frontend: cd frontend && npm run dev" -ForegroundColor White
} else {
    Write-Host ""
    Write-Host "[ISSUES FOUND] $($issues.Count) critical issue(s):" -ForegroundColor Red
    foreach ($issue in $issues) {
        Write-Host "  - $issue" -ForegroundColor Red
    }
    Write-Host ""
    Write-Host "Please fix these issues before running the app." -ForegroundColor Yellow
}

if ($warnings.Count -gt 0) {
    Write-Host ""
    Write-Host "[WARNINGS] $($warnings.Count) warning(s):" -ForegroundColor Yellow
    foreach ($warning in $warnings) {
        Write-Host "  - $warning" -ForegroundColor Yellow
    }
}

Write-Host ""
