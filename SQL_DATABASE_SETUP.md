# SQL Database Setup Guide for FYP Management System

## Quick Start Options

### Option 1: SQL Server LocalDB (Easiest for Development)

**Already installed with Visual Studio!** No additional installation needed.

1. **Verify installation:**
   ```powershell
   sqllocaldb info
   ```

2. **Connection string** (already in appsettings.json):
   ```
   Server=localhost;Database=FypManagementDB;Trusted_Connection=True;TrustServerCertificate=True;
   ```

3. **Create database:**
   ```powershell
   cd backend
   dotnet ef migrations add InitialCreate
   dotnet ef database update
   ```

---

### Option 2: SQL Server Express (Free, More Features)

1. **Download SQL Server 2022 Express:**
   - Visit: https://www.microsoft.com/en-us/sql-server/sql-server-downloads
   - Click "Download now" under Express edition

2. **Install SQL Server Express:**
   - Run the installer
   - Choose "Basic" installation
   - Note the server name (usually: `localhost\SQLEXPRESS` or just `localhost`)

3. **Update connection string in `backend/appsettings.json`:**
   ```json
   "ConnectionStrings": {
     "DefaultConnection": "Server=localhost\\SQLEXPRESS;Database=FypManagementDB;Trusted_Connection=True;TrustServerCertificate=True;"
   }
   ```

4. **Create database:**
   ```powershell
   cd backend
   dotnet ef migrations add InitialCreate
   dotnet ef database update
   ```

---

### Option 3: SQL Server with SQL Authentication

If you want to use username/password instead of Windows Authentication:

1. **Enable SQL Server Authentication:**
   - Open SQL Server Management Studio (SSMS)
   - Right-click server → Properties → Security
   - Select "SQL Server and Windows Authentication mode"
   - Restart SQL Server service

2. **Create SQL Login:**
   ```sql
   CREATE LOGIN fyp_user WITH PASSWORD = 'YourStrongPassword123!';
   CREATE USER fyp_user FOR LOGIN fyp_user;
   GRANT ALL PRIVILEGES ON DATABASE FypManagementDB TO fyp_user;
   ```

3. **Update connection string:**
   ```json
   "ConnectionStrings": {
     "DefaultConnection": "Server=localhost;Database=FypManagementDB;User Id=fyp_user;Password=YourStrongPassword123!;TrustServerCertificate=True;"
   }
   ```

---

### Option 4: Azure SQL Database (Cloud)

1. **Create Azure SQL Database:**
   - Go to Azure Portal: https://portal.azure.com
   - Create a resource → SQL Database
   - Set database name: `FypManagementDB`
   - Create new server or use existing
   - Choose pricing tier (Basic or Standard for development)

2. **Get connection string from Azure Portal:**
   - Go to your database → Connection strings
   - Copy the ADO.NET connection string

3. **Update `appsettings.json`:**
   ```json
   "ConnectionStrings": {
     "DefaultConnection": "Server=tcp:your-server.database.windows.net,1433;Initial Catalog=FypManagementDB;Persist Security Info=False;User ID=your-admin;Password=your-password;MultipleActiveResultSets=False;Encrypt=True;TrustServerCertificate=False;Connection Timeout=30;"
   }
   ```

4. **Configure Azure firewall:**
   - Add your IP address to firewall rules
   - Or allow all Azure services

---

## Step-by-Step Database Creation

### 1. Install .NET Entity Framework Tools

```powershell
dotnet tool install --global dotnet-ef
```

### 2. Navigate to Backend Directory

```powershell
cd c:\Users\malik\OneDrive\Desktop\fyp-management-system\backend
```

### 3. Restore Packages

```powershell
dotnet restore
```

### 4. Create Initial Migration

```powershell
dotnet ef migrations add InitialCreate
```

This creates a `Migrations` folder with the database schema.

### 5. Create Database and Tables

```powershell
dotnet ef database update
```

This creates:
- Database: `FypManagementDB`
- Tables: Users, Projects, Feedbacks, Analyses, Notifications

### 6. Verify Database Creation

**Using SQL Server Management Studio (SSMS):**
1. Connect to your server
2. Expand Databases
3. You should see `FypManagementDB`
4. Expand Tables to see all created tables

**Using PowerShell:**
```powershell
# For LocalDB
sqlcmd -S localhost -d FypManagementDB -Q "SELECT name FROM sys.tables"

# For SQL Express
sqlcmd -S localhost\SQLEXPRESS -d FypManagementDB -Q "SELECT name FROM sys.tables"
```

---

## Database Schema

### Tables Created:

1. **Users**
   - Id (Primary Key)
   - Name, Email, PasswordHash
   - Role (Admin, Student, Supervisor, Client)
   - StudentId, Department
   - CreatedAt, UpdatedAt

2. **Projects**
   - Id (Primary Key)
   - Title, Description, Status
   - StudentId (Foreign Key → Users)
   - SupervisorId (Foreign Key → Users)
   - ClientId (Foreign Key → Users)
   - DocumentUrl
   - SubmittedAt, ApprovedAt, CompletedAt

3. **Feedbacks**
   - Id (Primary Key)
   - ProjectId (Foreign Key → Projects)
   - ReviewerId (Foreign Key → Users)
   - Comments, Rating, Type
   - CreatedAt, UpdatedAt

4. **Analyses**
   - Id (Primary Key)
   - ProjectId (Foreign Key → Projects)
   - AnalysisType, Results, Score
   - CreatedAt

5. **Notifications**
   - Id (Primary Key)
   - UserId (Foreign Key → Users)
   - Title, Message, Type
   - IsRead, CreatedAt

---

## Seeding Initial Data (Optional)

Create a test admin user:

```powershell
# Using the API after it's running
$body = @{
    name = "Admin User"
    email = "admin@fyp.com"
    password = "Admin123!"
    role = "Admin"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:5000/api/auth/register" -Method Post -Body $body -ContentType "application/json"
```

Or manually insert via SQL:

```sql
INSERT INTO Users (Name, Email, PasswordHash, Role, CreatedAt)
VALUES ('Admin', 'admin@fyp.com', 'hashed_password_here', 'Admin', GETUTCDATE());
```

---

## Common Issues & Solutions

### Issue: "A network-related or instance-specific error occurred"
**Solution:** 
- Check SQL Server is running: `services.msc` → Look for SQL Server
- Verify connection string server name
- Check firewall settings

### Issue: "Cannot create database because it already exists"
**Solution:**
```powershell
dotnet ef database drop
dotnet ef database update
```

### Issue: "Login failed for user"
**Solution:**
- Verify SQL Server authentication mode
- Check username/password in connection string
- Ensure user has proper permissions

### Issue: "dotnet ef command not found"
**Solution:**
```powershell
dotnet tool install --global dotnet-ef
# Restart terminal after installation
```

### Issue: Migration errors
**Solution:**
```powershell
# Remove all migrations and start fresh
Remove-Item -Recurse -Force Migrations
dotnet ef migrations add InitialCreate
dotnet ef database update
```

---

## Checking Database Connection

Test your connection string:

```powershell
# Navigate to backend
cd backend

# Build the project
dotnet build

# Run with verbose logging
$env:ASPNETCORE_ENVIRONMENT="Development"
dotnet run
```

Look for logs indicating successful database connection.

---

## Backup and Restore

### Backup Database
```powershell
# Using SQL Server
sqlcmd -S localhost -Q "BACKUP DATABASE FypManagementDB TO DISK='C:\Backup\FypManagementDB.bak'"
```

### Restore Database
```powershell
sqlcmd -S localhost -Q "RESTORE DATABASE FypManagementDB FROM DISK='C:\Backup\FypManagementDB.bak'"
```

---

## Next Steps

After database setup:

1. ✅ Run the backend API: `dotnet run`
2. ✅ Test with Swagger: `https://localhost:5001/swagger`
3. ✅ Connect React frontend
4. ✅ Create test users and projects

For production deployment, remember to:
- Use strong passwords
- Enable SSL/TLS
- Regular backups
- Implement connection pooling
- Use environment variables for connection strings
