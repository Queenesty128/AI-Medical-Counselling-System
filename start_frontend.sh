#!/bin/bash

# Quick start frontend server for macOS/Linux

cd frontend

if [ ! -d "node_modules" ]; then
    echo "Installing dependencies..."
    npm install
fi

if [ ! -f ".env" ]; then
    echo "ERROR: .env file not found. Run setup.sh first."
    exit 1
fi

echo ""
echo "Starting Medical Counselling Frontend..."
echo "React will open at http://localhost:3000"
echo "Press Ctrl+C to stop"
echo ""

npm run dev
