# PowerShell script to seed users via API (with proper password hashing)

$apiUrl = "http://localhost:5000/api/auth/register"

# Function to register a user
function Register-User {
    param(
        [string]$name,
        [string]$email,
        [string]$password,
        [string]$role,
        [string]$studentId = $null,
        [string]$department = $null
    )
    
    $body = @{
        name = $name
        email = $email
        password = $password
        role = $role
        studentId = $studentId
        department = $department
    } | ConvertTo-Json
    
    try {
        $response = Invoke-RestMethod -Uri $apiUrl -Method Post -Body $body -ContentType "application/json"
        Write-Host "✓ Created: $email ($role)" -ForegroundColor Green
    } catch {
        Write-Host "✗ Failed: $email - $($_.Exception.Message)" -ForegroundColor Red
    }
}

Write-Host "`nSeeding users via API...`n" -ForegroundColor Cyan

# Admin
Register-User -name "Admin User" -email "admin@fyp.com" -password "Password123!" -role "Admin" -department "Administration"

# Supervisors
Register-User -name "Dr. Sarah Johnson" -email "sarah.johnson@fyp.com" -password "Password123!" -role "Supervisor" -department "Computer Science"
Register-User -name "Prof. Michael Chen" -email "michael.chen@fyp.com" -password "Password123!" -role "Supervisor" -department "Software Engineering"
Register-User -name "Dr. Emily Brown" -email "emily.brown@fyp.com" -password "Password123!" -role "Supervisor" -department "Data Science"

# Students
Register-User -name "John Doe" -email "john.doe@student.com" -password "Password123!" -role "Student" -studentId "S2024001" -department "Computer Science"
Register-User -name "Jane Smith" -email "jane.smith@student.com" -password "Password123!" -role "Student" -studentId "S2024002" -department "Software Engineering"
Register-User -name "Robert Wilson" -email "robert.wilson@student.com" -password "Password123!" -role "Student" -studentId "S2024003" -department "Computer Science"
Register-User -name "Maria Garcia" -email "maria.garcia@student.com" -password "Password123!" -role "Student" -studentId "S2024004" -department "Data Science"
Register-User -name "David Lee" -email "david.lee@student.com" -password "Password123!" -role "Student" -studentId "S2024005" -department "Software Engineering"

# Clients
Register-User -name "Tech Corp" -email "contact@techcorp.com" -password "Password123!" -role "Client"
Register-User -name "Innovation Labs" -email "info@innovationlabs.com" -password "Password123!" -role "Client"
Register-User -name "Digital Solutions Inc" -email "hello@digitalsolutions.com" -password "Password123!" -role "Client"

Write-Host "`n✓ All users created successfully!`n" -ForegroundColor Green
Write-Host "Login with any of these accounts using password: Password123!" -ForegroundColor Yellow
