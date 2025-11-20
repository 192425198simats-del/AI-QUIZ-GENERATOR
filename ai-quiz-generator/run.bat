@echo off
echo ============================================================
echo AI Quiz Generator - Complete Startup
echo ============================================================
echo.

echo [STEP 1/2] Starting Backend Server...
echo.
start "AI Quiz Backend" cmd /k "cd /d "%~dp0backend" && python app.py"
echo Backend starting in new window...
echo Waiting 5 seconds for backend to initialize...
timeout /t 5 /nobreak >nul

echo.
echo [STEP 2/2] Starting Frontend Server...
echo.
start "AI Quiz Frontend" cmd /k "cd /d "%~dp0frontend" && npm run dev"
echo Frontend starting in new window...

echo.
echo ============================================================
echo Both servers are starting!
echo ============================================================
echo.
echo Backend:  http://127.0.0.1:5000
echo Frontend: http://localhost:3001 (or 3000)
echo.
echo Wait 10 seconds then open: http://localhost:3001
echo.
echo To stop servers: Close the terminal windows or press Ctrl+C
echo ============================================================
echo.
echo Press any key to open browser...
pause >nul

start http://localhost:3001

