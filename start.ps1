# Start droid diagnostic terminal and open Chrome in kiosk mode
# Run from the droid-diagnostic folder: .\start.ps1

$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $ScriptDir

Write-Host "Starting Droid Diagnostic Terminal..."
docker compose up --build -d

# Wait for nginx to be ready
Write-Host "Waiting for server..."
do {
    Start-Sleep -Milliseconds 500
    try {
        $response = Invoke-WebRequest -Uri "http://localhost:8080" -UseBasicParsing -ErrorAction Stop
        $ready = $true
    }
    catch {
        $ready = $false
    }
} while (-not $ready)

Write-Host "Launching browser..."
$chrome = "C:\Program Files\Google\Chrome\Application\chrome.exe"
if (-not (Test-Path $chrome)) {
    $chrome = "C:\Program Files (x86)\Google\Chrome\Application\chrome.exe"
}

if (Test-Path $chrome) {
    Start-Process $chrome --ArgumentList `
        "--kiosk",
    "--no-default-browser-check",
    "--disable-pinch",
    "--overscroll-history-navigation=0",
    "http://localhost:8080"
}
else {
    Write-Warning "Chrome not found. Open http://localhost:8080 manually and press F11 for full screen."
}
