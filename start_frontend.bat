@echo off
REM Quick start frontend server for Windows

cd frontend

if not exist "node_modules" (
    echo Installing dependencies...
    call npm install
)

if not exist ".env" (
    echo ERROR: .env file not found. Run setup.bat first.
    pause
    exit /b 1
)

echo.
echo Starting Medical Counselling Frontend...
echo React will open at http://localhost:3000
echo Press Ctrl+C to stop
echo.

call npm run dev

pause
