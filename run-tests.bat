@echo off
echo Opening Student Portal Testing Suite...
echo.

REM Check if test-portal.html exists
if not exist "test-portal.html" (
    echo ERROR: test-portal.html not found
    echo Please ensure you're in the correct directory
    pause
    exit /b 1
)

REM Open the testing page in default browser
echo Opening automated testing suite in your default browser...
start test-portal.html

echo.
echo The testing suite should now be open in your browser.
echo Make sure your backend server is running before running tests.
echo.
pause
