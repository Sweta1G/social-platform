@echo off
echo Starting SocialMind Application...
echo.

echo Checking MongoDB service...
sc query MongoDB > nul 2>&1
if %errorlevel% equ 0 (
    echo ✓ MongoDB service is available
) else (
    echo ✗ MongoDB service not found. Please install MongoDB Community Server.
    echo Visit: https://www.mongodb.com/try/download/community
    pause
    exit /b 1
)

echo.
echo Starting backend server...
cd /d "%~dp0server"
start "SocialMind Backend" cmd /k "npm run dev"

echo Waiting for backend to initialize...
timeout /t 3 /nobreak > nul

echo.
echo Starting frontend server...
cd /d "%~dp0"
start "SocialMind Frontend" cmd /k "npm run dev"

echo.
echo ✓ SocialMind is starting up!
echo ✓ Backend: http://localhost:5000
echo ✓ Frontend: http://localhost:5176 (or next available port)
echo.
echo Press any key to close this window...
pause > nul