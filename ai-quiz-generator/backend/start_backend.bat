@echo off
echo ============================================================
echo AI Quiz Generator - Backend Startup
echo ============================================================
echo.

REM Change to backend directory
cd /d "%~dp0"

echo [1/3] Checking Python installation...
python --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Python is not installed or not in PATH
    echo Please install Python 3.8+ from https://www.python.org/
    pause
    exit /b 1
)
python --version
echo.

echo [2/3] Checking dependencies...
python check_dependencies.py
if errorlevel 1 (
    echo.
    echo ERROR: Failed to install dependencies
    echo Please run manually: pip install -r requirements.txt
    pause
    exit /b 1
)
echo.

echo [3/3] Starting Flask backend server...
echo.
echo ============================================================
echo Backend will start on: http://127.0.0.1:5000
echo Press Ctrl+C to stop the server
echo ============================================================
echo.

python app.py

pause
