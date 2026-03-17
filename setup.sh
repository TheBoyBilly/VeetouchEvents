#!/bin/bash
# VeetouchEvents - Installation Script
# This script helps set up and run the VeetouchEvents website locally

echo "🎉 VeetouchEvents - Setup Script"
echo "=================================="
echo ""

# Check if Python is installed
if command -v python3 &> /dev/null; then
    echo "✅ Python 3 detected"
    echo ""
    echo "Starting local development server..."
    echo "Visit: http://localhost:8000"
    echo ""
    echo "Press Ctrl+C to stop the server"
    echo ""
    python3 -m http.server 8000
elif command -v python &> /dev/null; then
    echo "✅ Python detected"
    echo ""
    echo "Starting local development server..."
    echo "Visit: http://localhost:8000"
    echo ""
    echo "Press Ctrl+C to stop the server"
    echo ""
    python -m http.server 8000
elif command -v node &> /dev/null; then
    echo "✅ Node.js detected (Python not found)"
    echo ""
    echo "Installing http-server..."
    npm install -g http-server
    echo ""
    echo "Starting development server..."
    echo "Visit: http://localhost:8080"
    echo ""
    http-server
else
    echo "❌ No Python or Node.js found"
    echo ""
    echo "Please install one of the following:"
    echo "1. Python 3: https://www.python.org/downloads/"
    echo "2. Node.js: https://nodejs.org/"
    echo ""
    echo "Or open index.html directly in your browser"
fi
