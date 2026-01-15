@echo off
echo ========================================
echo Starting Frontend Server
echo ========================================
cd frontend
if exist node_modules (
    echo Starting frontend on http://localhost:5173...
    call npm run dev
) else (
    echo ERROR: Dependencies not installed!
    echo Please run install-frontend.bat first
    pause
)
cd ..
pause
