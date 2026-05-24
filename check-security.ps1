# PlayIndia Security Check Script for PowerShell
Write-Host "========================================" -ForegroundColor Green
Write-Host "   PlayIndia Project Security Checks" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""

# Backend Security Check
Write-Host "Checking Backend Security..." -ForegroundColor Yellow
Write-Host ""
Set-Location "$PSScriptRoot\backend"
$result = npm run security
if ($LASTEXITCODE -ne 0) {
    Write-Host "[WARNING] Backend security check completed with issues" -ForegroundColor Red
} else {
    Write-Host "[SUCCESS] Backend security check passed" -ForegroundColor Green
}
Write-Host ""

# Mobile App Security Check
Write-Host "Checking Mobile App Security..." -ForegroundColor Yellow
Write-Host ""
Set-Location "$PSScriptRoot\PlayIndia"
$result = npm run security
if ($LASTEXITCODE -ne 0) {
    Write-Host "[WARNING] Mobile app security check completed with issues" -ForegroundColor Red
} else {
    Write-Host "[SUCCESS] Mobile app security check passed" -ForegroundColor Green
}
Write-Host ""

# Web Application Security Check
Write-Host "Checking Web Application Security..." -ForegroundColor Yellow
Write-Host ""
Set-Location "$PSScriptRoot\website"
$result = npm run security
if ($LASTEXITCODE -ne 0) {
    Write-Host "[WARNING] Web app security check completed with issues" -ForegroundColor Red
} else {
    Write-Host "[SUCCESS] Web app security check passed" -ForegroundColor Green
}
Write-Host ""

Write-Host "========================================" -ForegroundColor Green
Write-Host "   Security Check Summary" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""
Write-Host "All security checks completed!" -ForegroundColor Cyan
Write-Host ""
Write-Host "Next Steps:" -ForegroundColor Yellow
Write-Host "1. Review any vulnerabilities reported" -ForegroundColor White
Write-Host "2. Run 'npm audit fix' in each directory to fix issues" -ForegroundColor White
Write-Host "3. For critical issues, consult SECURITY_SUMMARY.md" -ForegroundColor White
Write-Host ""
