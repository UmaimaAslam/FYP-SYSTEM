-- Seed Data for FYP Management System
-- Run this script in SQL Server Management Studio after creating the database

USE FypManagementDB;
GO

-- Note: Passwords are hashed with BCrypt
-- All sample passwords are: "Password123!"
-- BCrypt hash for "Password123!": $2a$11$XvGhPGOCOzYZnXKxKWVSHe.PjJL0YHqB3Qx8rJWFZD/5Y1hKZVMr6

-- Insert Admin User
INSERT INTO Users (Name, Email, PasswordHash, Role, StudentId, Department, CreatedAt, UpdatedAt)
VALUES 
('Admin User', 'admin@fyp.com', '$2a$11$XvGhPGOCOzYZnXKxKWVSHe.PjJL0YHqB3Qx8rJWFZD/5Y1hKZVMr6', 'Admin', NULL, 'Administration', GETUTCDATE(), NULL);

-- Insert Supervisors
INSERT INTO Users (Name, Email, PasswordHash, Role, StudentId, Department, CreatedAt, UpdatedAt)
VALUES 
('Dr. Sarah Johnson', 'sarah.johnson@fyp.com', '$2a$11$XvGhPGOCOzYZnXKxKWVSHe.PjJL0YHqB3Qx8rJWFZD/5Y1hKZVMr6', 'Supervisor', NULL, 'Computer Science', GETUTCDATE(), NULL),
('Prof. Michael Chen', 'michael.chen@fyp.com', '$2a$11$XvGhPGOCOzYZnXKxKWVSHe.PjJL0YHqB3Qx8rJWFZD/5Y1hKZVMr6', 'Supervisor', NULL, 'Software Engineering', GETUTCDATE(), NULL),
('Dr. Emily Brown', 'emily.brown@fyp.com', '$2a$11$XvGhPGOCOzYZnXKxKWVSHe.PjJL0YHqB3Qx8rJWFZD/5Y1hKZVMr6', 'Supervisor', NULL, 'Data Science', GETUTCDATE(), NULL);

-- Insert Students
INSERT INTO Users (Name, Email, PasswordHash, Role, StudentId, Department, CreatedAt, UpdatedAt)
VALUES 
('John Doe', 'john.doe@student.com', '$2a$11$XvGhPGOCOzYZnXKxKWVSHe.PjJL0YHqB3Qx8rJWFZD/5Y1hKZVMr6', 'Student', 'S2024001', 'Computer Science', GETUTCDATE(), NULL),
('Jane Smith', 'jane.smith@student.com', '$2a$11$XvGhPGOCOzYZnXKxKWVSHe.PjJL0YHqB3Qx8rJWFZD/5Y1hKZVMr6', 'Student', 'S2024002', 'Software Engineering', GETUTCDATE(), NULL),
('Robert Wilson', 'robert.wilson@student.com', '$2a$11$XvGhPGOCOzYZnXKxKWVSHe.PjJL0YHqB3Qx8rJWFZD/5Y1hKZVMr6', 'Student', 'S2024003', 'Computer Science', GETUTCDATE(), NULL),
('Maria Garcia', 'maria.garcia@student.com', '$2a$11$XvGhPGOCOzYZnXKxKWVSHe.PjJL0YHqB3Qx8rJWFZD/5Y1hKZVMr6', 'Student', 'S2024004', 'Data Science', GETUTCDATE(), NULL),
('David Lee', 'david.lee@student.com', '$2a$11$XvGhPGOCOzYZnXKxKWVSHe.PjJL0YHqB3Qx8rJWFZD/5Y1hKZVMr6', 'Student', 'S2024005', 'Software Engineering', GETUTCDATE(), NULL);

-- Insert Clients
INSERT INTO Users (Name, Email, PasswordHash, Role, StudentId, Department, CreatedAt, UpdatedAt)
VALUES 
('Tech Corp', 'contact@techcorp.com', '$2a$11$XvGhPGOCOzYZnXKxKWVSHe.PjJL0YHqB3Qx8rJWFZD/5Y1hKZVMr6', 'Client', NULL, NULL, GETUTCDATE(), NULL),
('Innovation Labs', 'info@innovationlabs.com', '$2a$11$XvGhPGOCOzYZnXKxKWVSHe.PjJL0YHqB3Qx8rJWFZD/5Y1hKZVMr6', 'Client', NULL, NULL, GETUTCDATE(), NULL),
('Digital Solutions Inc', 'hello@digitalsolutions.com', '$2a$11$XvGhPGOCOzYZnXKxKWVSHe.PjJL0YHqB3Qx8rJWFZD/5Y1hKZVMr6', 'Client', NULL, NULL, GETUTCDATE(), NULL);

GO

-- Verify inserted data
SELECT 
    Id,
    Name,
    Email,
    Role,
    StudentId,
    Department,
    CreatedAt
FROM Users
ORDER BY 
    CASE Role
        WHEN 'Admin' THEN 1
        WHEN 'Supervisor' THEN 2
        WHEN 'Student' THEN 3
        WHEN 'Client' THEN 4
    END,
    Name;

GO

PRINT 'Sample users created successfully!';
PRINT '';
PRINT 'Login Credentials (All passwords: Password123!):';
PRINT '================================================';
PRINT 'Admin:      admin@fyp.com';
PRINT 'Supervisor: sarah.johnson@fyp.com';
PRINT 'Supervisor: michael.chen@fyp.com';
PRINT 'Supervisor: emily.brown@fyp.com';
PRINT 'Student:    john.doe@student.com';
PRINT 'Student:    jane.smith@student.com';
PRINT 'Student:    robert.wilson@student.com';
PRINT 'Student:    maria.garcia@student.com';
PRINT 'Student:    david.lee@student.com';
PRINT 'Client:     contact@techcorp.com';
PRINT 'Client:     info@innovationlabs.com';
PRINT 'Client:     hello@digitalsolutions.com';
