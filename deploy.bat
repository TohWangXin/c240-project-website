@echo off
echo ===========================================
echo  Project Portfolio - Deployment Script
echo ===========================================
echo.

REM Check if git is initialized
if not exist .git (
    echo Initializing Git repository...
    git init
    git add .
    git commit -m "Initial commit: Complete portfolio website"
    echo.
    echo Git repository initialized successfully!
    echo.
    echo Next steps:
    echo 1. Create a new repository on GitHub
    echo 2. Copy the repository URL
    echo 3. Run: git remote add origin [YOUR_REPO_URL]
    echo 4. Run: git branch -M main
    echo 5. Run: git push -u origin main
    echo 6. Enable GitHub Pages in repository settings
    echo.
    pause
) else (
    echo Git repository already exists.
    echo.
    echo Adding changes and pushing to GitHub...
    git add .
    git status
    echo.
    set /p commit_msg=Enter commit message (or press Enter for default): 
    if "%commit_msg%"=="" set commit_msg=Update portfolio website
    
    git commit -m "%commit_msg%"
    git push
    
    echo.
    echo Changes pushed successfully!
    echo Your website should update on GitHub Pages shortly.
    echo.
    pause
)