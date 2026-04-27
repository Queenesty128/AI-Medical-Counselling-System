#!/bin/bash

# Quick start backend server for macOS/Linux

cd backend

if [ ! -d "venv" ]; then
    echo "ERROR: Virtual environment not found. Run setup.sh first."
    exit 1
fi

source venv/bin/activate

if [ ! -f ".env" ]; then
    echo "ERROR: .env file not found. Run setup.sh first."
    exit 1
fi

echo ""
echo "Starting Medical Counselling Backend..."
echo "FastAPI will run on http://localhost:8000"
echo "Press Ctrl+C to stop"
echo ""

uvicorn main:app --reload
