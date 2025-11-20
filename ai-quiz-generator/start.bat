@echo off
echo ========================================
echo AI-Powered Quiz Generator
echo ========================================
echo.

echo [1/4] Checking Python...
python --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Python is not installed or not in PATH
    echo Please install Python 3.9+ from python.org
    pause
    exit /b 1
)
echo Python found!

echo.
echo [2/4] Checking Node.js...
node --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js is not installed or not in PATH
    echo Please install Node.js 16+ from nodejs.org
    pause
    exit /b 1
)
echo Node.js found!

echo.
echo [3/4] Installing Backend Dependencies...
cd backend
if not exist "venv" (
    echo Creating virtual environment...
    python -m venv venv
)
call venv\Scripts\activate
pip install -r requirements.txt >nul 2>&1
echo Backend ready!

echo.
echo [4/4] Installing Frontend Dependencies...
cd ..\frontend
if not exist "node_modules" (
    echo Installing npm packages...
    call npm install >nul 2>&1
)
echo Frontend ready!

echo.
echo ========================================
echo Starting Servers...
echo ========================================
echo Backend: http://127.0.0.1:5000
echo Frontend: http://localhost:3000
echo.
echo Press Ctrl+C to stop both servers
echo ========================================

cd ..\backend
start cmd /k "call venv\Scripts\activate && python app.py"

timeout /t 3 /nobreak >nul

cd ..\frontend
start cmd /k "npm run dev"

echo.
echo Servers started in new windows!
echo Open http://localhost:3000 in your browser
pause
