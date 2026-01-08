# PowerShell script for Windows
# Setup script for SevaLink Frontend
# Creates .env.local files from .env.example files

Write-Host "Setting up SevaLink Frontend environment files..." -ForegroundColor Cyan

$apps = @("patient-web", "hospital-web", "fleet-web", "driver-pwa", "admin-web")

foreach ($app in $apps) {
    $examplePath = "apps\$app\.env.example"
    $localPath = "apps\$app\.env.local"
    
    if (Test-Path $examplePath) {
        if (-not (Test-Path $localPath)) {
            Copy-Item $examplePath $localPath
            Write-Host "✓ Created $localPath" -ForegroundColor Green
        } else {
            Write-Host "⚠ $localPath already exists, skipping..." -ForegroundColor Yellow
        }
    }
}

Write-Host ""
Write-Host "Setup complete! Please edit the .env.local files with your actual values." -ForegroundColor Cyan
Write-Host "See SETUP.md for details on what values to fill in." -ForegroundColor Cyan


