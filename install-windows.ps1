# One-paste installer for Claude Code (Windows PowerShell)
# Run in PowerShell:  Set-ExecutionPolicy -Scope Process Bypass; .\install-windows.ps1
$ErrorActionPreference = "Stop"

function Info($m) { Write-Host "ℹ️  $m" -ForegroundColor Cyan }
function Warn($m) { Write-Host "⚠️  $m" -ForegroundColor Yellow }
function OK($m)   { Write-Host "✅ $m" -ForegroundColor Green }
function Fail($m) { Write-Host "❌ $m" -ForegroundColor Red; exit 1 }

Info "Setting up Claude Code on Windows. ~3 minutes."

# 1. Node.js
$node = Get-Command node -ErrorAction SilentlyContinue
if ($node) {
    $ver = (node -v).TrimStart('v').Split('.')[0]
    if ([int]$ver -ge 18) { OK "Node.js $(node -v) detected" } else { $needNode = $true }
} else { $needNode = $true }

if ($needNode) {
    Warn "Installing Node.js LTS via winget..."
    winget install OpenJS.NodeJS.LTS --silent --accept-package-agreements --accept-source-agreements
    $env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")
    OK "Node.js installed. You may need to restart PowerShell."
}

# 2. Claude Code
$claude = Get-Command claude -ErrorAction SilentlyContinue
if ($claude) { OK "Claude Code already installed" }
else {
    Info "Installing Claude Code..."
    npm install -g @anthropic-ai/claude-code
    OK "Claude Code installed"
}

Write-Host ""
OK "All set!"
Warn "NEXT STEPS:"
Write-Host "  1. In this same folder, type:  claude"
Write-Host "  2. Login with the trial code Ju gave you"
Write-Host "  3. When Claude prompts you, type:  /setup"
