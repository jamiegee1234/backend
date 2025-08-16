@echo off
echo ========================================
echo Sports Manager Backend Setup
echo ========================================
echo.

echo Checking if Node.js is installed...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Node.js is not installed!
    echo Please install Node.js 18+ from https://nodejs.org/
    pause
    exit /b 1
)
echo Node.js found: 
node --version

echo.
echo Checking if pnpm is installed...
pnpm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo pnpm not found. Installing globally...
    npm install -g pnpm
    if %errorlevel% neq 0 (
        echo ERROR: Failed to install pnpm!
        echo You can continue with npm instead
        pause
    ) else (
        echo pnpm installed successfully!
    )
) else (
    echo pnpm found:
    pnpm --version
)

echo.
echo Installing dependencies...
if exist "package.json" (
    pnpm install
    if %errorlevel% neq 0 (
        echo Trying with npm instead...
        npm install
    )
) else (
    echo ERROR: package.json not found!
    echo Make sure you're in the backend directory
    pause
    exit /b 1
)

echo.
echo Setting up environment file...
if not exist ".env" (
    if exist "env.example" (
        copy "env.example" ".env"
        echo Created .env file from env.example
        echo IMPORTANT: Please edit .env with your database credentials!
    ) else (
        echo ERROR: env.example not found!
        pause
        exit /b 1
    )
) else (
    echo .env file already exists
)

echo.
echo ========================================
echo Setup Complete!
echo ========================================
echo.
echo Next steps:
echo 1. Edit .env file with your database credentials
echo 2. Run: pnpm db:generate
echo 3. Run: pnpm db:push  
echo 4. Run: pnpm db:seed
echo 5. Run: pnpm dev
echo.
echo Press any key to exit...
pause >nul
