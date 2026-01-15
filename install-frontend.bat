@echo off
echo ========================================
echo Installing Frontend Dependencies
echo ========================================
cd frontend
if exist package.json (
    echo Installing npm packages...
    call npm install
    echo.
    echo Frontend dependencies installed successfully!
    echo.
    echo Next steps:
    echo 1. Configure frontend/.env file
    echo 2. Run: npm run dev
) else (
    echo ERROR: package.json not found in frontend folder!
    pause
)
cd ..
pause
