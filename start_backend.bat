@echo off
REM Quick start backend server for Windows

cd backend

if exist "venv\Scripts\activate.bat" (
    call venv\Scripts\activate.bat
) else (
    echo ERROR: Virtual environment not found. Run setup.bat first.
    pause
    exit /b 1
)

if not exist ".env" (
    echo ERROR: .env file not found. Run setup.bat first.
    pause
    exit /b 1
)

echo.
echo Starting Medical Counselling Backend...
echo FastAPI will run on http://localhost:8000
echo Press Ctrl+C to stop
echo.

uvicorn main:app --reload

pause
