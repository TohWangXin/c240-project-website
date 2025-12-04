@echo off
echo ===========================================
echo  Project Portfolio - Development Server
echo ===========================================
echo.
echo Starting local development server...
echo.
echo Your website will be available at:
echo http://localhost:8000
echo.
echo Press Ctrl+C to stop the server
echo.

REM Try Python 3 first, then Python 2, then Node.js
python -m http.server 8000 2>nul || (
    python -m SimpleHTTPServer 8000 2>nul || (
        echo Python not found. Trying Node.js...
        npx serve . -p 8000 2>nul || (
            echo Neither Python nor Node.js found.
            echo Please install Python or Node.js to run the development server.
            echo.
            echo Alternative: Use VS Code Live Server extension
            echo 1. Install "Live Server" extension in VS Code
            echo 2. Right-click on index.html
            echo 3. Select "Open with Live Server"
            pause
        )
    )
)