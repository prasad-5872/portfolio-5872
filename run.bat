@echo off
setlocal enabledelayedexpansion
title K. Penchala Prasad - Portfolio Launcher
cd /d "%~dp0"

echo ========================================================
echo       K. PENCHALA PRASAD - PORTFOLIO DEV SERVER
echo ========================================================
echo.

:: 1. Clean up any hanging node processes holding port 3000
echo Checking port 3000...
for /f "tokens=5" %%a in ('netstat -aon 2^>nul ^| findstr ":3000" ^| findstr "LISTENING"') do (
    echo Freeing port 3000 from process %%a...
    taskkill /F /PID %%a >nul 2>&1
)

:: 2. Ensure dependencies are present
if not exist "node_modules\" (
    echo Installing dependencies, please wait...
    call npm install
)

:: 3. Launch browser after server starts
start "" cmd /c "timeout /t 4 /nobreak >nul && start http://localhost:3000"

echo.
echo Starting development server on http://localhost:3000 ...
echo Press Ctrl+C in this window anytime to stop the server.
echo.

call npm run dev

pause
