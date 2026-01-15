@echo off
echo ========================================
echo Installing Backend Dependencies
echo ========================================
cd backend
if exist package.json (
    echo Installing npm packages...
    call npm install
    echo.
    echo Backend dependencies installed successfully!
    echo.
    echo Next steps:
    echo 1. Configure backend/.env file
    echo 2. Run: npm run migrate
    echo 3. Run: npm run seed
    echo 4. Run: npm run dev
) else (
    echo ERROR: package.json not found in backend folder!
    pause
)
cd ..
pause
