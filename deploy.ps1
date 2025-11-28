# PowerShell deployment script for Google Cloud Run
# Usage: .\deploy.ps1

Write-Host "🚀 Starting deployment to Google Cloud Run..." -ForegroundColor Cyan

# Check if gcloud is installed
try {
    $gcloudVersion = gcloud --version 2>&1
    Write-Host "✅ gcloud CLI found" -ForegroundColor Green
} catch {
    Write-Host "❌ Error: gcloud CLI is not installed" -ForegroundColor Red
    Write-Host "Install from: https://cloud.google.com/sdk/docs/install" -ForegroundColor Yellow
    exit 1
}

# Check if Docker is installed
try {
    $dockerVersion = docker --version 2>&1
    Write-Host "✅ Docker found" -ForegroundColor Green
} catch {
    Write-Host "❌ Error: Docker is not installed" -ForegroundColor Red
    Write-Host "Install from: https://www.docker.com/get-started" -ForegroundColor Yellow
    exit 1
}

# Get project ID
$PROJECT_ID = gcloud config get-value project 2>&1

if ([string]::IsNullOrEmpty($PROJECT_ID)) {
    Write-Host "❌ Error: No Google Cloud project set" -ForegroundColor Red
    Write-Host "Run: gcloud config set project YOUR_PROJECT_ID" -ForegroundColor Yellow
    exit 1
}

Write-Host "📦 Project ID: $PROJECT_ID" -ForegroundColor Cyan

# Check for required environment variables
if ([string]::IsNullOrEmpty($env:MONGODB_URI)) {
    Write-Host "⚠️  Warning: MONGODB_URI not set" -ForegroundColor Yellow
    $env:MONGODB_URI = Read-Host "Enter MongoDB URI"
}

if ([string]::IsNullOrEmpty($env:JWT_SECRET)) {
    Write-Host "⚠️  Warning: JWT_SECRET not set" -ForegroundColor Yellow
    Write-Host "Generating a random secret..." -ForegroundColor Cyan
    # Generate random base64 string (simplified - use proper method in production)
    $bytes = New-Object byte[] 32
    [System.Security.Cryptography.RandomNumberGenerator]::Fill($bytes)
    $env:JWT_SECRET = [Convert]::ToBase64String($bytes)
    Write-Host "Generated JWT_SECRET: $env:JWT_SECRET" -ForegroundColor Green
}

# Set defaults if not provided
if ([string]::IsNullOrEmpty($env:ADMIN_EMAIL)) { $env:ADMIN_EMAIL = "admin@example.com" }
if ([string]::IsNullOrEmpty($env:ADMIN_PASSWORD)) { $env:ADMIN_PASSWORD = "admin123" }
if ([string]::IsNullOrEmpty($env:NEXT_PUBLIC_APP_NAME)) { $env:NEXT_PUBLIC_APP_NAME = "Be a Santa This Christmas" }
if ([string]::IsNullOrEmpty($env:NEXT_PUBLIC_PROJECT_NAME)) { $env:NEXT_PUBLIC_PROJECT_NAME = "Senior Citizen Home Project" }

Write-Host "🔨 Building and deploying..." -ForegroundColor Cyan

# Submit build
$buildCommand = "gcloud builds submit --config=cloudbuild.yaml " +
    "--substitutions=_MONGODB_URI=`"$env:MONGODB_URI`"," +
    "_JWT_SECRET=`"$env:JWT_SECRET`"," +
    "_ADMIN_EMAIL=`"$env:ADMIN_EMAIL`"," +
    "_ADMIN_PASSWORD=`"$env:ADMIN_PASSWORD`"," +
    "_NEXT_PUBLIC_APP_NAME=`"$env:NEXT_PUBLIC_APP_NAME`"," +
    "_NEXT_PUBLIC_PROJECT_NAME=`"$env:NEXT_PUBLIC_PROJECT_NAME`""

Invoke-Expression $buildCommand

Write-Host "✅ Deployment complete!" -ForegroundColor Green
Write-Host "🌐 Getting your app URL..." -ForegroundColor Cyan

$url = gcloud run services describe household-donations --region=us-central1 --format="value(status.url)" 2>&1
Write-Host "Your app is available at: $url" -ForegroundColor Green

