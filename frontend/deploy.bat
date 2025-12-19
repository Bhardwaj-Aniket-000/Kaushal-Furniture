@echo off
echo ========================================
echo   Bansal Industry - Build Script
echo ========================================
echo.

echo [1/3] Installing dependencies...
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Failed to install dependencies
    pause
    exit /b %errorlevel%
)

echo.
echo [2/3] Building production bundle...
call npm run build
if %errorlevel% neq 0 (
    echo ERROR: Build failed
    pause
    exit /b %errorlevel%
)

echo.
echo [3/3] Build completed successfully!
echo.
echo ========================================
echo   Build Output: dist folder
echo ========================================
echo.
echo Next Steps:
echo 1. Upload all files from 'dist' folder to your hosting
echo 2. Make sure .htaccess file is included
echo 3. Test your website
echo.
echo For detailed deployment guide, see DEPLOYMENT_GUIDE.md
echo.
pause
