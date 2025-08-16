# Sports Manager Backend Setup Script
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Sports Manager Backend Setup" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check Node.js
Write-Host "Checking if Node.js is installed..." -ForegroundColor Yellow
try {
    $nodeVersion = node --version
    Write-Host "Node.js found: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "ERROR: Node.js is not installed!" -ForegroundColor Red
    Write-Host "Please install Node.js 18+ from https://nodejs.org/" -ForegroundColor Red
    Read-Host "Press Enter to exit"
    exit 1
}

# Check pnpm
Write-Host ""
Write-Host "Checking if pnpm is installed..." -ForegroundColor Yellow
try {
    $pnpmVersion = pnpm --version
    Write-Host "pnpm found: $pnpmVersion" -ForegroundColor Green
} catch {
    Write-Host "pnpm not found. Installing globally..." -ForegroundColor Yellow
    try {
        npm install -g pnpm
        Write-Host "pnpm installed successfully!" -ForegroundColor Green
    } catch {
        Write-Host "ERROR: Failed to install pnpm!" -ForegroundColor Red
        Write-Host "You can continue with npm instead" -ForegroundColor Yellow
    }
}

# Install dependencies
Write-Host ""
Write-Host "Installing dependencies..." -ForegroundColor Yellow
if (Test-Path "package.json") {
    try {
        pnpm install
        Write-Host "Dependencies installed successfully!" -ForegroundColor Green
    } catch {
        Write-Host "Trying with npm instead..." -ForegroundColor Yellow
        npm install
    }
} else {
    Write-Host "ERROR: package.json not found!" -ForegroundColor Red
    Write-Host "Make sure you're in the backend directory" -ForegroundColor Red
    Read-Host "Press Enter to exit"
    exit 1
}

# Setup environment file
Write-Host ""
Write-Host "Setting up environment file..." -ForegroundColor Yellow
if (-not (Test-Path ".env")) {
    if (Test-Path "env.example") {
        Copy-Item "env.example" ".env"
        Write-Host "Created .env file from env.example" -ForegroundColor Green
        Write-Host "IMPORTANT: Please edit .env with your database credentials!" -ForegroundColor Red
    } else {
        Write-Host "ERROR: env.example not found!" -ForegroundColor Red
        Read-Host "Press Enter to exit"
        exit 1
    }
} else {
    Write-Host ".env file already exists" -ForegroundColor Green
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Setup Complete!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Yellow
Write-Host "1. Edit .env file with your database credentials" -ForegroundColor White
Write-Host "2. Run: pnpm db:generate" -ForegroundColor White
Write-Host "3. Run: pnpm db:push" -ForegroundColor White
Write-Host "4. Run: pnpm db:seed" -ForegroundColor White
Write-Host "5. Run: pnpm dev" -ForegroundColor White
Write-Host ""
Read-Host "Press Enter to exit"
