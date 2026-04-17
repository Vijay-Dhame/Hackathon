# EcoChain — Start All Services
# Run this from the project root: .\start-all.ps1

$root = $PSScriptRoot

Write-Host "============================================" -ForegroundColor Cyan
Write-Host " EcoChain — Starting ALL Services" -ForegroundColor Cyan
Write-Host "============================================" -ForegroundColor Cyan

# 1. Backend (Node.js on port 5001)
Write-Host "`n[1/3] Starting Backend (Node.js)..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$root\backend'; npm run dev" -WindowStyle Normal

Start-Sleep 2

# 2. Frontend (Vite on port 5173)
Write-Host "[2/3] Starting Frontend (Vite)..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$root\web'; npm run dev" -WindowStyle Normal

Start-Sleep 2

# 3. Python AI Report Generator (FastAPI on port 8001)
Write-Host "[3/3] Starting AI Report Generator (Python FastAPI on port 8001)..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$root\ai\Report_Generator\backend'; python -m uvicorn api:app --host 0.0.0.0 --port 8001 --reload" -WindowStyle Normal

Write-Host "`n============================================" -ForegroundColor Green
Write-Host " All services started!" -ForegroundColor Green
Write-Host "============================================" -ForegroundColor Green
Write-Host ""
Write-Host " Frontend : http://localhost:5173" -ForegroundColor White
Write-Host " Backend  : http://localhost:5001" -ForegroundColor White
Write-Host " AI API   : http://localhost:8001" -ForegroundColor White
Write-Host ""
Write-Host " QUICK MINT TEST CREDITS (run in another terminal):" -ForegroundColor Magenta
Write-Host ' Invoke-RestMethod -Uri "http://localhost:5001/api/admin/mint-credits" -Method POST -ContentType "application/json" -Body "{""email"":""dev@industry"",""amount"":500}"' -ForegroundColor Gray
Write-Host ""
Write-Host " METAMASK SEPOLIA SETUP:" -ForegroundColor Magenta
Write-Host "  Network Name : Sepolia Testnet" -ForegroundColor White
Write-Host "  RPC URL      : https://rpc.sepolia.org  (or use Alchemy/Infura)" -ForegroundColor White
Write-Host "  Chain ID     : 11155111" -ForegroundColor White
Write-Host "  Currency     : ETH" -ForegroundColor White
Write-Host "  Explorer     : https://sepolia.etherscan.io" -ForegroundColor White
Write-Host ""
Write-Host " GET FREE SEPOLIA ETH:" -ForegroundColor Magenta
Write-Host "  https://sepoliafaucet.com  (Alchemy Sepolia Faucet)" -ForegroundColor White
Write-Host "  https://faucet.sepolia.dev (Google Cloud Faucet)" -ForegroundColor White
