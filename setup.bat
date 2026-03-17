@echo off
REM VeetouchEvents - Windows Installation Script
REM This script helps set up and run the VeetouchEvents website locally

echo.
echo ====================================
echo 🎉 VeetouchEvents - Setup Script
echo ====================================
echo.

REM Check if Python is installed
python --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Python not found
    echo.
    echo Trying Node.js instead...
    node --version >nul 2>&1
    if errorlevel 1 (
        echo ❌ Node.js not found either
        echo.
        echo Please install one of the following:
        echo 1. Python: https://www.python.org/downloads/
        echo 2. Node.js: https://nodejs.org/
        echo.
        echo Or open index.html directly in your browser
        pause
        exit /b 1
    ) else (
        echo ✅ Node.js detected
        echo.
        echo Installing http-server...
        npm install -g http-server
        echo.
        echo Starting development server...
        echo Visit: http://localhost:8080
        echo.
        http-server
    )
) else (
    echo ✅ Python detected
    echo.
    echo Starting local development server...
    echo Visit: http://localhost:8000
    echo.
    echo Press Ctrl+C to stop the server
    echo.
    python -m http.server 8000
)

pause
