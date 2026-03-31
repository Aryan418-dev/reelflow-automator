#!/bin/bash

echo "🚀 Starting Instagram Content Automation Platform"
echo ""
echo "Installing dependencies..."
npm install --silent

echo ""
echo "Starting backend server (port 3000)..."
npm run dev:backend &
BACKEND_PID=$!

sleep 2

echo "Starting frontend dev server (port 5173)..."
npm run dev:frontend &
FRONTEND_PID=$!

echo ""
echo "✅ Platform is running!"
echo ""
echo "📱 Frontend: http://localhost:5173"
echo "⚙️  Backend: http://localhost:3000"
echo ""
echo "Press Ctrl+C to stop both servers"
echo ""

wait