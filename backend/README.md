# FYP Management System - Backend API

## ASP.NET Core Web API with SQL Server

This is the backend API for the FYP Management System built with ASP.NET Core 8.0 and Entity Framework Core.

## Prerequisites

- .NET 8.0 SDK or later
- SQL Server (LocalDB, Express, or Full Edition)
- Visual Studio 2022 or VS Code with C# extension

## Database Setup

### Option 1: Using SQL Server LocalDB (Recommended for Development)

1. **Verify SQL Server LocalDB is installed:**
   ```powershell
   sqllocaldb info
   ```

2. **The connection string is already configured in `appsettings.json`:**
   ```json
   "Server=localhost;Database=FypManagementDB;Trusted_Connection=True;TrustServerCertificate=True;"
   ```

### Option 2: Using SQL Server Express or Full Edition

1. **Install SQL Server** from [Microsoft's website](https://www.microsoft.com/en-us/sql-server/sql-server-downloads)

2. **Update the connection string** in `appsettings.json`:
   ```json
   "ConnectionStrings": {
     "DefaultConnection": "Server=YOUR_SERVER_NAME;Database=FypManagementDB;Trusted_Connection=True;TrustServerCertificate=True;"
   }
   ```
   
   Or with SQL Authentication:
   ```json
   "ConnectionStrings": {
     "DefaultConnection": "Server=YOUR_SERVER_NAME;Database=FypManagementDB;User Id=YOUR_USERNAME;Password=YOUR_PASSWORD;TrustServerCertificate=True;"
   }
   ```

### Option 3: Using Azure SQL Database

1. **Create Azure SQL Database** in Azure Portal

2. **Update connection string:**
   ```json
   "ConnectionStrings": {
     "DefaultConnection": "Server=tcp:your-server.database.windows.net,1433;Initial Catalog=FypManagementDB;Persist Security Info=False;User ID=your-username;Password=your-password;MultipleActiveResultSets=False;Encrypt=True;TrustServerCertificate=False;Connection Timeout=30;"
   }
   ```

## Installation & Running

### 1. Navigate to backend directory
```powershell
cd backend
```

### 2. Restore NuGet packages
```powershell
dotnet restore
```

### 3. Create the database using Entity Framework migrations
```powershell
# Add initial migration
dotnet ef migrations add InitialCreate

# Update database (creates tables)
dotnet ef database update
```

### 4. Run the API
```powershell
dotnet run
```

The API will start on:
- HTTPS: `https://localhost:5001`
- HTTP: `http://localhost:5000`

## Entity Framework Commands

### Create a new migration
```powershell
dotnet ef migrations add MigrationName
```

### Update database to latest migration
```powershell
dotnet ef database update
```

### Rollback to a specific migration
```powershell
dotnet ef database update PreviousMigrationName
```

### Remove last migration (if not applied)
```powershell
dotnet ef migrations remove
```

### View pending migrations
```powershell
dotnet ef migrations list
```

## Database Schema

### Tables Created:
- **Users** - Student, Supervisor, Client, Admin accounts
- **Projects** - FYP project submissions
- **Feedbacks** - Reviews and comments on projects
- **Analyses** - Project analysis results (plagiarism, quality)
- **Notifications** - User notifications

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `POST /api/auth/logout` - User logout

### Users
- `GET /api/users` - Get all users (Admin only)
- `GET /api/users/{id}` - Get user by ID
- `GET /api/users/supervisors` - Get all supervisors
- `GET /api/users/clients` - Get all clients

### Projects
- `GET /api/projects` - Get projects (filtered by role)
- `GET /api/projects/{id}` - Get project by ID
- `POST /api/projects` - Create new project (Student)
- `PUT /api/projects/{id}` - Update project
- `POST /api/projects/{id}/approve` - Approve project (Supervisor/Admin)
- `POST /api/projects/{id}/reject` - Reject project (Supervisor/Admin)
- `DELETE /api/projects/{id}` - Delete project (Admin)

### Feedback
- `GET /api/feedback` - Get all feedback
- `GET /api/feedback/project/{projectId}` - Get feedback for a project
- `POST /api/feedback` - Create feedback (Supervisor/Client/Admin)
- `DELETE /api/feedback/{id}` - Delete feedback (Admin)

### Notifications
- `GET /api/notifications` - Get user notifications
- `POST /api/notifications/{id}/read` - Mark notification as read
- `POST /api/notifications/read-all` - Mark all as read
- `DELETE /api/notifications/{id}` - Delete notification

### Analyses
- `GET /api/analyses` - Get all analyses
- `GET /api/analyses/{id}` - Get analysis by ID
- `POST /api/analyses` - Create analysis (Supervisor/Admin)
- `DELETE /api/analyses/{id}` - Delete analysis (Admin)

## Testing the API

### Using Swagger UI (Recommended)
1. Run the API
2. Navigate to `https://localhost:5001/swagger`
3. Test endpoints directly from the browser

### Using PowerShell
```powershell
# Register a new user
$body = @{
    name = "John Doe"
    email = "john@example.com"
    password = "Password123"
    role = "Student"
    studentId = "S12345"
} | ConvertTo-Json

Invoke-RestMethod -Uri "https://localhost:5001/api/auth/register" -Method Post -Body $body -ContentType "application/json"
```

## Security Notes

⚠️ **IMPORTANT**: Change the JWT Secret Key in `appsettings.json` before deploying to production!

```json
"JwtSettings": {
  "SecretKey": "YourSuperSecretKeyHere_MinimumOf32CharactersLong_ChangeThisInProduction"
}
```

## Connecting to React Frontend

The API is configured with CORS to accept requests from:
- `http://localhost:3000`
- `http://localhost:3001`

Make sure your React app is using the correct API URL in the environment variables.

## Troubleshooting

### Database connection issues
- Verify SQL Server is running
- Check connection string in `appsettings.json`
- Try `dotnet ef database update --verbose` for detailed error messages

### Migration errors
- Delete the `Migrations` folder and start fresh with `dotnet ef migrations add InitialCreate`
- Ensure database name doesn't conflict with existing databases

### Port already in use
- Change ports in `Properties/launchSettings.json` or `appsettings.json`
