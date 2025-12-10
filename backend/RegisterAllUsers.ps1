# Register all Pakistani users via API to get proper BCrypt hashes
$baseUrl = "http://localhost:5000/api/auth/register"
$password = "Password123!"

Write-Host "Registering Pakistani users..." -ForegroundColor Cyan
Start-Sleep -Seconds 2

# Supervisors
$users = @(
    @{name="Dr. Muhammad Ahmed"; email="dr.ahmed@comsats.edu.pk"; role="Supervisor"; department="Computer Science"},
    @{name="Dr. Ayesha Malik"; email="dr.ayesha@comsats.edu.pk"; role="Supervisor"; department="Software Engineering"},
    @{name="Dr. Hassan Ali"; email="dr.hassan@comsats.edu.pk"; role="Supervisor"; department="Computer Science"},
    @{name="Dr. Fatima Zahra"; email="dr.fatima@comsats.edu.pk"; role="Supervisor"; department="Information Technology"},
    @{name="Dr. Bilal Shahid"; email="dr.bilal@comsats.edu.pk"; role="Supervisor"; department="Artificial Intelligence"},
    
    # Clients
    @{name="TechCorp Pakistan"; email="contact@techcorp.pk"; role="Client"; department="IT Industry"},
    @{name="Systems Limited"; email="projects@systemsltd.com.pk"; role="Client"; department="Software House"},
    @{name="NADRA"; email="fyp@nadra.gov.pk"; role="Client"; department="Government"},
    @{name="Jazz Pakistan"; email="innovation@jazz.com.pk"; role="Client"; department="Telecom"},
    
    # Students
    @{name="Ali Raza"; email="ali.raza@student.comsats.edu.pk"; role="Student"; department="Computer Science"; studentId="FA21-BCS-001"},
    @{name="Zainab Nasir"; email="zainab.nasir@student.comsats.edu.pk"; role="Student"; department="Computer Science"; studentId="FA21-BCS-002"},
    @{name="Hamza Iqbal"; email="hamza.iqbal@student.comsats.edu.pk"; role="Student"; department="Software Engineering"; studentId="FA21-BSE-101"},
    @{name="Maryam Khan"; email="maryam.khan@student.comsats.edu.pk"; role="Student"; department="Software Engineering"; studentId="FA21-BSE-102"},
    @{name="Usman Ahmed"; email="usman.ahmed@student.comsats.edu.pk"; role="Student"; department="Computer Science"; studentId="FA21-BCS-003"},
    @{name="Sana Malik"; email="sana.malik@student.comsats.edu.pk"; role="Student"; department="Information Technology"; studentId="FA21-BIT-201"},
    @{name="Fahad Hassan"; email="fahad.hassan@student.comsats.edu.pk"; role="Student"; department="Information Technology"; studentId="FA21-BIT-202"},
    @{name="Aisha Tariq"; email="aisha.tariq@student.comsats.edu.pk"; role="Student"; department="Artificial Intelligence"; studentId="FA21-BAI-301"},
    @{name="Bilal Shafiq"; email="bilal.shafiq@student.comsats.edu.pk"; role="Student"; department="Artificial Intelligence"; studentId="FA21-BAI-302"},
    @{name="Hira Shahzad"; email="hira.shahzad@student.comsats.edu.pk"; role="Student"; department="Computer Science"; studentId="FA21-BCS-004"},
    @{name="Imran Farooq"; email="imran.farooq@student.comsats.edu.pk"; role="Student"; department="Software Engineering"; studentId="FA21-BSE-103"},
    @{name="Nida Abbas"; email="nida.abbas@student.comsats.edu.pk"; role="Student"; department="Information Technology"; studentId="FA21-BIT-203"}
)

$count = 0
foreach ($user in $users) {
    $user.password = $password
    $body = $user | ConvertTo-Json
    
    try {
        $response = Invoke-RestMethod -Uri $baseUrl -Method Post -Body $body -ContentType "application/json" -ErrorAction Stop
        $count++
        Write-Host "✓ Registered: $($user.email)" -ForegroundColor Green
    } catch {
        Write-Host "✗ Failed: $($user.email) - $($_.Exception.Message)" -ForegroundColor Red
    }
}

Write-Host ""
Write-Host "Registered $count users successfully!" -ForegroundColor Green
Write-Host "Password for all users: Password123!" -ForegroundColor Yellow
