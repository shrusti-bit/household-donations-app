# PowerShell script to create .env.local file
# Run: .\create-env.ps1

Write-Host "Creating .env.local file..." -ForegroundColor Cyan

# Generate JWT Secret
Write-Host "Generating JWT Secret..." -ForegroundColor Yellow
$jwtSecret = [Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Maximum 256 }))

# MongoDB connection string with URL-encoded password
# Password: <Shelter@project> encoded as: %3CShelter%40project%3E
$mongodbUri = "mongodb+srv://admin:%3CShelter%40project%3E@cluster0.vn1cyi3.mongodb.net/household-donations?retryWrites=true&w=majority"

# Create .env.local content
$envContent = @"
# MongoDB Connection
# Password is URL-encoded: <Shelter@project> = %3CShelter%40project%3E
MONGODB_URI=$mongodbUri

# JWT Secret for Admin Authentication (auto-generated)
JWT_SECRET=$jwtSecret

# Admin Credentials (for initial setup)
# Change these to your preferred admin credentials
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=admin123

# App Configuration
NEXT_PUBLIC_APP_NAME=Be a Santa This Christmas
NEXT_PUBLIC_PROJECT_NAME=Senior Citizen Home Project

# UPI QR Code (Base64 or URL)
UPI_QR_CODE_URL=/images/upi-qr.png
"@

# Write to file
$envContent | Out-File -FilePath ".env.local" -Encoding utf8 -NoNewline

Write-Host "✅ .env.local file created successfully!" -ForegroundColor Green
Write-Host ""
Write-Host "Generated JWT Secret: $jwtSecret" -ForegroundColor Yellow
Write-Host ""
Write-Host "⚠️  IMPORTANT:" -ForegroundColor Red
Write-Host "1. Review .env.local and update ADMIN_EMAIL and ADMIN_PASSWORD" -ForegroundColor Yellow
Write-Host "2. Never commit .env.local to Git (it's already in .gitignore)" -ForegroundColor Yellow
Write-Host "3. For production, set these variables in your hosting platform" -ForegroundColor Yellow
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Cyan
Write-Host "  npm run dev          # Start development server" -ForegroundColor White
Write-Host "  npm run seed         # Seed database with sample items" -ForegroundColor White

