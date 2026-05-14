@echo off
echo ========================================
echo Netlify Deployment Script
echo ========================================
echo.
echo This script will guide you through deploying to Netlify.
echo.
echo Before running this script, make sure you have:
echo 1. Node.js and npm installed
echo 2. Git installed and your project is committed
echo 3. A Netlify account
echo.
pause

echo.
echo Step 1: Installing Netlify CLI...
echo If you already have it installed, you can skip this step.
echo.
choice /c YN /m "Do you want to install Netlify CLI? (Y/N)"
if errorlevel 2 goto skip_install
npm install -g netlify-cli
:skip_install

echo.
echo Step 2: Login to Netlify...
echo This will open a browser window for authentication.
netlify login

echo.
echo Step 3: Checking site status...
netlify status

echo.
echo Step 4: Initializing Netlify site...
echo If you're already linked to a site, you can skip this.
echo.
choice /c YN /m "Do you want to initialize a new site? (Y/N)"
if errorlevel 2 goto skip_init
netlify init
:skip_init

echo.
echo Step 5: Deploying to Netlify...
echo.
echo Choose deployment type:
echo 1. Preview deployment (non-production)
echo 2. Production deployment
echo.
choice /c 12 /m "Enter your choice (1/2)"
if errorlevel 2 goto prod_deploy
echo.
echo Deploying preview...
netlify deploy
goto end
:prod_deploy
echo.
echo Deploying to production...
netlify deploy --prod
:end

echo.
echo ========================================
echo Deployment process completed!
echo ========================================
echo.
echo Next steps:
echo 1. Check the deployment URL provided above
echo 2. Set up continuous deployment in Netlify dashboard
echo 3. Configure custom domain if needed
echo.
pause