@echo off
REM Medical Counselling Application - Windows Setup Script

echo.
echo ========================================
echo AI Medical Counselling - Setup Script
echo ========================================
echo.

REM Check Python installation
python --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Python is not installed or not in PATH
    echo Please install Python 3.8+ from https://www.python.org
    pause
    exit /b 1
)

REM Check Node.js installation
node --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js is not installed or not in PATH
    echo Please install Node.js 16+ from https://nodejs.org
    pause
    exit /b 1
)

echo Python version:
python --version
echo .
echo Node.js version:
node --version
echo.

REM Setup Backend
echo.
echo ========================================
echo Setting up Backend...
echo ========================================
echo.

cd backend

if not exist "venv" (
    echo Creating virtual environment...
    python -m venv venv
)

echo Activating virtual environment...
call venv\Scripts\activate.bat

echo Installing Python dependencies...
pip install -r requirements.txt

if not exist ".env" (
    echo.
    echo Creating .env file from template...
    copy .env.example .env
    echo Please edit backend\.env and add your OpenAI API key
    echo.
)

cd ..

REM Setup Frontend
echo.
echo ========================================
echo Setting up Frontend...
echo ========================================
echo.

cd frontend

echo Installing Node dependencies...
call npm install

if not exist ".env" (
    echo.
    echo Creating .env file from template...
    copy .env.example .env
)

cd ..

echo.
echo ========================================
echo Setup Complete!
echo ========================================
echo.
echo Next steps:
echo.
echo 1. Edit backend\.env and add your OpenAI API key
echo.
echo 2. Start Backend (Terminal 1):
echo    cd backend
echo    venv\Scripts\activate
echo    uvicorn main:app --reload
echo.
echo 3. Start Frontend (Terminal 2):
echo    cd frontend
echo    npm run dev
echo.
echo 4. Open browser: http://localhost:3000
echo.
pause
