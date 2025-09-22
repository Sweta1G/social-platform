# SocialMind Application Startup Script
Write-Host "🚀 Starting SocialMind Application..." -ForegroundColor Cyan
Write-Host ""

# Check MongoDB service
Write-Host "Checking MongoDB service..." -ForegroundColor Yellow
$mongoService = Get-Service -Name "MongoDB" -ErrorAction SilentlyContinue

if ($mongoService) {
    if ($mongoService.Status -eq "Running") {
        Write-Host "✅ MongoDB service is running" -ForegroundColor Green
    } else {
        Write-Host "⚠️  MongoDB service found but not running. Starting..." -ForegroundColor Yellow
        try {
            Start-Service -Name "MongoDB"
            Write-Host "✅ MongoDB service started successfully" -ForegroundColor Green
        } catch {
            Write-Host "❌ Failed to start MongoDB service. Please check permissions." -ForegroundColor Red
            Read-Host "Press Enter to continue anyway"
        }
    }
} else {
    Write-Host "❌ MongoDB service not found. Please install MongoDB Community Server." -ForegroundColor Red
    Write-Host "Visit: https://www.mongodb.com/try/download/community" -ForegroundColor Cyan
    Read-Host "Press Enter to continue without database"
}

Write-Host ""
Write-Host "Starting backend server..." -ForegroundColor Yellow
$backendPath = Join-Path $PSScriptRoot "server"
Start-Process -FilePath "cmd.exe" -ArgumentList "/k", "cd /d `"$backendPath`" && npm run dev" -WindowStyle Normal

Write-Host "Waiting for backend to initialize..." -ForegroundColor Yellow
Start-Sleep -Seconds 3

Write-Host ""
Write-Host "Starting frontend server..." -ForegroundColor Yellow
Start-Process -FilePath "cmd.exe" -ArgumentList "/k", "cd /d `"$PSScriptRoot`" && npm run dev" -WindowStyle Normal

Write-Host ""
Write-Host "✅ SocialMind is starting up!" -ForegroundColor Green
Write-Host "🔗 Backend:  http://localhost:5000" -ForegroundColor Cyan
Write-Host "🌐 Frontend: http://localhost:5176 (or next available port)" -ForegroundColor Cyan
Write-Host ""
Write-Host "💡 Tip: Wait a few seconds for both servers to fully start" -ForegroundColor Blue
Write-Host "📝 Check the command windows for any error messages" -ForegroundColor Blue
Write-Host ""
Read-Host "Press Enter to close this window"