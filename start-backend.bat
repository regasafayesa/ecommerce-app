@echo off
echo ========================================
echo Starting Backend Server
echo ========================================
cd backend
if exist node_modules (
    echo Starting server on port 5000...
    call npm run dev
) else (
    echo ERROR: Dependencies not installed!
    echo Please run install-backend.bat first
    pause
)
cd ..
pause
