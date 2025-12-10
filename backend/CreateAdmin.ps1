# Quick register one admin user
$body = @{
    name = "Admin User"
    email = "admin@fyp.com"
    password = "Password123!"
    role = "Admin"
    department = "Administration"
} | ConvertTo-Json

Write-Host "Registering admin user..." -ForegroundColor Cyan
try {
    $response = Invoke-RestMethod -Uri "http://localhost:5000/api/auth/register" -Method Post -Body $body -ContentType "application/json"
    Write-Host "✓ Success! Admin user created." -ForegroundColor Green
    Write-Host "Email: admin@fyp.com" -ForegroundColor Yellow
    Write-Host "Password: Password123!" -ForegroundColor Yellow
} catch {
    Write-Host "✗ Error: $($_.Exception.Message)" -ForegroundColor Red
    Write-Host "Make sure the API is running on http://localhost:5000" -ForegroundColor Yellow
}
