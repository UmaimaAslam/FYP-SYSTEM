-- FYP Management System - Pakistani Seed Data
-- Database: FypManagementDB
-- Date: December 10, 2025

USE FypManagementDB;
GO

-- Clear existing data
DELETE FROM Notifications;
DELETE FROM Analyses;
DELETE FROM Feedbacks;
DELETE FROM Projects;
DELETE FROM Users;
GO

-- Reset identity seeds
DBCC CHECKIDENT ('Notifications', RESEED, 0);
DBCC CHECKIDENT ('Analyses', RESEED, 0);
DBCC CHECKIDENT ('Feedbacks', RESEED, 0);
DBCC CHECKIDENT ('Projects', RESEED, 0);
DBCC CHECKIDENT ('Users', RESEED, 0);
GO

-- Insert Admin User
INSERT INTO Users (Name, Email, PasswordHash, Role, Department, CreatedAt, UpdatedAt)
VALUES 
('Admin Khan', 'admin@comsats.edu.pk', '$2a$11$8ZqVq7Xw3Y4gHjN5KwLxJe8rLVvXn2vRpMQW3Zc7K4P1.aLVvXn2v', 'Admin', 'Administration', GETUTCDATE(), GETUTCDATE());

-- Insert Supervisors
INSERT INTO Users (Name, Email, PasswordHash, Role, Department, CreatedAt, UpdatedAt)
VALUES 
('Dr. Muhammad Ahmed', 'dr.ahmed@comsats.edu.pk', '$2a$11$8ZqVq7Xw3Y4gHjN5KwLxJe8rLVvXn2vRpMQW3Zc7K4P1.aLVvXn2v', 'Supervisor', 'Computer Science', GETUTCDATE(), GETUTCDATE()),
('Dr. Ayesha Malik', 'dr.ayesha@comsats.edu.pk', '$2a$11$8ZqVq7Xw3Y4gHjN5KwLxJe8rLVvXn2vRpMQW3Zc7K4P1.aLVvXn2v', 'Supervisor', 'Software Engineering', GETUTCDATE(), GETUTCDATE()),
('Dr. Hassan Ali', 'dr.hassan@comsats.edu.pk', '$2a$11$8ZqVq7Xw3Y4gHjN5KwLxJe8rLVvXn2vRpMQW3Zc7K4P1.aLVvXn2v', 'Supervisor', 'Computer Science', GETUTCDATE(), GETUTCDATE()),
('Dr. Fatima Zahra', 'dr.fatima@comsats.edu.pk', '$2a$11$8ZqVq7Xw3Y4gHjN5KwLxJe8rLVvXn2vRpMQW3Zc7K4P1.aLVvXn2v', 'Supervisor', 'Information Technology', GETUTCDATE(), GETUTCDATE()),
('Dr. Bilal Shahid', 'dr.bilal@comsats.edu.pk', '$2a$11$8ZqVq7Xw3Y4gHjN5KwLxJe8rLVvXn2vRpMQW3Zc7K4P1.aLVvXn2v', 'Supervisor', 'Artificial Intelligence', GETUTCDATE(), GETUTCDATE());

-- Insert Clients
INSERT INTO Users (Name, Email, PasswordHash, Role, Department, CreatedAt, UpdatedAt)
VALUES 
('TechCorp Pakistan', 'contact@techcorp.pk', '$2a$11$8ZqVq7Xw3Y4gHjN5KwLxJe8rLVvXn2vRpMQW3Zc7K4P1.aLVvXn2v', 'Client', 'IT Industry', GETUTCDATE(), GETUTCDATE()),
('Systems Limited', 'projects@systemsltd.com.pk', '$2a$11$8ZqVq7Xw3Y4gHjN5KwLxJe8rLVvXn2vRpMQW3Zc7K4P1.aLVvXn2v', 'Client', 'Software House', GETUTCDATE(), GETUTCDATE()),
('NADRA', 'fyp@nadra.gov.pk', '$2a$11$8ZqVq7Xw3Y4gHjN5KwLxJe8rLVvXn2vRpMQW3Zc7K4P1.aLVvXn2v', 'Client', 'Government', GETUTCDATE(), GETUTCDATE()),
('Jazz Pakistan', 'innovation@jazz.com.pk', '$2a$11$8ZqVq7Xw3Y4gHjN5KwLxJe8rLVvXn2vRpMQW3Zc7K4P1.aLVvXn2v', 'Client', 'Telecom', GETUTCDATE(), GETUTCDATE());

-- Insert Students
INSERT INTO Users (Name, Email, PasswordHash, Role, StudentId, Department, CreatedAt, UpdatedAt)
VALUES 
('Ali Raza', 'ali.raza@student.comsats.edu.pk', '$2a$11$8ZqVq7Xw3Y4gHjN5KwLxJe8rLVvXn2vRpMQW3Zc7K4P1.aLVvXn2v', 'Student', 'FA21-BCS-001', 'Computer Science', GETUTCDATE(), GETUTCDATE()),
('Zainab Nasir', 'zainab.nasir@student.comsats.edu.pk', '$2a$11$8ZqVq7Xw3Y4gHjN5KwLxJe8rLVvXn2vRpMQW3Zc7K4P1.aLVvXn2v', 'Student', 'FA21-BCS-002', 'Computer Science', GETUTCDATE(), GETUTCDATE()),
('Hamza Iqbal', 'hamza.iqbal@student.comsats.edu.pk', '$2a$11$8ZqVq7Xw3Y4gHjN5KwLxJe8rLVvXn2vRpMQW3Zc7K4P1.aLVvXn2v', 'Student', 'FA21-BSE-101', 'Software Engineering', GETUTCDATE(), GETUTCDATE()),
('Maryam Khan', 'maryam.khan@student.comsats.edu.pk', '$2a$11$8ZqVq7Xw3Y4gHjN5KwLxJe8rLVvXn2vRpMQW3Zc7K4P1.aLVvXn2v', 'Student', 'FA21-BSE-102', 'Software Engineering', GETUTCDATE(), GETUTCDATE()),
('Usman Ahmed', 'usman.ahmed@student.comsats.edu.pk', '$2a$11$8ZqVq7Xw3Y4gHjN5KwLxJe8rLVvXn2vRpMQW3Zc7K4P1.aLVvXn2v', 'Student', 'FA21-BCS-003', 'Computer Science', GETUTCDATE(), GETUTCDATE()),
('Sana Malik', 'sana.malik@student.comsats.edu.pk', '$2a$11$8ZqVq7Xw3Y4gHjN5KwLxJe8rLVvXn2vRpMQW3Zc7K4P1.aLVvXn2v', 'Student', 'FA21-BIT-201', 'Information Technology', GETUTCDATE(), GETUTCDATE()),
('Fahad Hassan', 'fahad.hassan@student.comsats.edu.pk', '$2a$11$8ZqVq7Xw3Y4gHjN5KwLxJe8rLVvXn2vRpMQW3Zc7K4P1.aLVvXn2v', 'Student', 'FA21-BIT-202', 'Information Technology', GETUTCDATE(), GETUTCDATE()),
('Aisha Tariq', 'aisha.tariq@student.comsats.edu.pk', '$2a$11$8ZqVq7Xw3Y4gHjN5KwLxJe8rLVvXn2vRpMQW3Zc7K4P1.aLVvXn2v', 'Student', 'FA21-BAI-301', 'Artificial Intelligence', GETUTCDATE(), GETUTCDATE()),
('Bilal Shafiq', 'bilal.shafiq@student.comsats.edu.pk', '$2a$11$8ZqVq7Xw3Y4gHjN5KwLxJe8rLVvXn2vRpMQW3Zc7K4P1.aLVvXn2v', 'Student', 'FA21-BAI-302', 'Artificial Intelligence', GETUTCDATE(), GETUTCDATE()),
('Hira Shahzad', 'hira.shahzad@student.comsats.edu.pk', '$2a$11$8ZqVq7Xw3Y4gHjN5KwLxJe8rLVvXn2vRpMQW3Zc7K4P1.aLVvXn2v', 'Student', 'FA21-BCS-004', 'Computer Science', GETUTCDATE(), GETUTCDATE()),
('Imran Farooq', 'imran.farooq@student.comsats.edu.pk', '$2a$11$8ZqVq7Xw3Y4gHjN5KwLxJe8rLVvXn2vRpMQW3Zc7K4P1.aLVvXn2v', 'Student', 'FA21-BSE-103', 'Software Engineering', GETUTCDATE(), GETUTCDATE()),
('Nida Abbas', 'nida.abbas@student.comsats.edu.pk', '$2a$11$8ZqVq7Xw3Y4gHjN5KwLxJe8rLVvXn2vRpMQW3Zc7K4P1.aLVvXn2v', 'Student', 'FA21-BIT-203', 'Information Technology', GETUTCDATE(), GETUTCDATE());

-- Insert Projects (Pakistani context)
INSERT INTO Projects (Title, Description, Status, StudentId, SupervisorId, ClientId, DocumentUrl, SubmittedAt, CreatedAt, UpdatedAt)
VALUES 
-- Approved Projects
('E-Voting System for Pakistan Elections', 
'Development of a secure blockchain-based electronic voting system for Pakistan''s elections. Features include biometric verification, tamper-proof vote recording, real-time counting, and integration with NADRA database for voter authentication.', 
'Approved', 
11, 2, 9, 
'https://drive.google.com/evoting-project.pdf', 
DATEADD(day, -45, GETUTCDATE()), 
DATEADD(day, -60, GETUTCDATE()), 
DATEADD(day, -30, GETUTCDATE())),

('Smart Traffic Management for Lahore', 
'AI-powered traffic management system using computer vision and IoT sensors to optimize traffic flow in Lahore. Includes real-time congestion detection, adaptive signal timing, and mobile app for citizens to report traffic issues.', 
'Approved', 
12, 3, 7, 
'https://drive.google.com/traffic-lahore.pdf', 
DATEADD(day, -40, GETUTCDATE()), 
DATEADD(day, -55, GETUTCDATE()), 
DATEADD(day, -25, GETUTCDATE())),

('Urdu Speech Recognition System', 
'Deep learning-based speech recognition system for Urdu language with regional accent support. Includes voice-to-text conversion, natural language processing, and integration with mobile applications for accessibility.', 
'Approved', 
13, 6, 10, 
'https://drive.google.com/urdu-speech.pdf', 
DATEADD(day, -35, GETUTCDATE()), 
DATEADD(day, -50, GETUTCDATE()), 
DATEADD(day, -20, GETUTCDATE())),

('Pakistan Agriculture Prediction App', 
'Mobile application for Pakistani farmers to predict crop yield, disease detection using AI, weather forecasting, and market price predictions. Supports multiple crops including wheat, rice, cotton, and sugarcane.', 
'Approved', 
14, 6, NULL, 
'https://drive.google.com/agri-app.pdf', 
DATEADD(day, -30, GETUTCDATE()), 
DATEADD(day, -45, GETUTCDATE()), 
DATEADD(day, -15, GETUTCDATE())),

-- In Progress Projects
('Healthcare Management System for Rural Pakistan', 
'Web-based healthcare management system designed for rural health centers in Pakistan. Features include patient records, telemedicine capabilities, medicine inventory, and multilingual support (Urdu, Punjabi, Pashto, Sindhi).', 
'In Progress', 
15, 4, NULL, 
'https://drive.google.com/healthcare-rural.pdf', 
DATEADD(day, -20, GETUTCDATE()), 
DATEADD(day, -35, GETUTCDATE()), 
DATEADD(day, -10, GETUTCDATE())),

('Online Learning Platform with Urdu Content', 
'E-learning platform specifically designed for Pakistani students with Urdu interface and localized content. Includes video lectures, interactive quizzes, progress tracking, and certificate generation aligned with HEC standards.', 
'In Progress', 
16, 3, 8, 
'https://drive.google.com/elearning-urdu.pdf', 
DATEADD(day, -15, GETUTCDATE()), 
DATEADD(day, -30, GETUTCDATE()), 
DATEADD(day, -5, GETUTCDATE())),

('Smart Energy Monitoring for Pakistani Homes', 
'IoT-based energy monitoring and management system for residential users in Pakistan. Helps reduce electricity bills by monitoring consumption patterns, providing load shedding alerts, and suggesting optimal appliance usage during off-peak hours.', 
'In Progress', 
17, 2, 10, 
'https://drive.google.com/smart-energy.pdf', 
DATEADD(day, -10, GETUTCDATE()), 
DATEADD(day, -25, GETUTCDATE()), 
DATEADD(day, -3, GETUTCDATE())),

-- Submitted (Pending Review)
('Pakistan Tourism Mobile App', 
'Comprehensive tourism app showcasing Pakistan''s northern areas, historical sites, cultural heritage, and adventure tourism. Features include AR-based guides, hotel bookings, travel itineraries, and safety information for tourists.', 
'Submitted', 
18, 6, NULL, 
'https://drive.google.com/tourism-app.pdf', 
DATEADD(day, -5, GETUTCDATE()), 
DATEADD(day, -20, GETUTCDATE()), 
GETUTCDATE()),

('Halal Food Verification System', 
'Blockchain-based supply chain tracking system for halal food certification in Pakistan. Enables consumers to verify halal authenticity through QR code scanning, tracks products from farm to table, and maintains certified supplier database.', 
'Submitted', 
19, 4, 8, 
'https://drive.google.com/halal-verify.pdf', 
DATEADD(day, -3, GETUTCDATE()), 
DATEADD(day, -18, GETUTCDATE()), 
GETUTCDATE()),

-- Draft Projects
('Rickshaw Booking App for Pakistan', 
'Mobile application for booking rickshaws and qingqis in Pakistani cities. Features include GPS tracking, fare estimation, driver ratings, digital payments through JazzCash/Easypaisa, and safety features for passengers.', 
'Draft', 
20, NULL, NULL, 
NULL, 
NULL, 
DATEADD(day, -15, GETUTCDATE()), 
DATEADD(day, -5, GETUTCDATE())),

('Flood Early Warning System', 
'AI-powered flood prediction and early warning system for Pakistan using weather data, river monitoring, and historical flood patterns. Includes SMS alerts, mobile app notifications, and evacuation route planning for affected areas.', 
'Draft', 
21, NULL, NULL, 
NULL, 
NULL, 
DATEADD(day, -12, GETUTCDATE()), 
DATEADD(day, -3, GETUTCDATE())),

('Pakistan Job Portal for Fresh Graduates', 
'Specialized job portal connecting Pakistani fresh graduates with employers. Features include skill assessment tests, CV builder with ATS optimization, interview preparation, and internship opportunities from top Pakistani companies.', 
'Draft', 
22, NULL, NULL, 
NULL, 
NULL, 
DATEADD(day, -10, GETUTCDATE()), 
GETUTCDATE());

-- Insert Feedback (from Supervisors and Clients)
INSERT INTO Feedbacks (ProjectId, ReviewerId, Comments, Rating, Type, CreatedAt, UpdatedAt)
VALUES 
-- Feedback for E-Voting System
(1, 2, 'بہترین کام! The blockchain implementation is solid and the NADRA integration is well thought out. Security measures are comprehensive. Ready for final presentation.', 9.5, 'Supervisor', DATEADD(day, -28, GETUTCDATE()), DATEADD(day, -28, GETUTCDATE())),
(1, 9, 'Excellent project with practical implementation. We are interested in a pilot program in selected constituencies. The biometric integration meets our security standards.', 9.0, 'Client', DATEADD(day, -25, GETUTCDATE()), DATEADD(day, -25, GETUTCDATE())),

-- Feedback for Traffic Management
(2, 3, 'Outstanding work on the AI model! The accuracy for Lahore traffic patterns is impressive. Consider adding support for motorcycles as they are dominant in Lahore traffic.', 9.0, 'Supervisor', DATEADD(day, -23, GETUTCDATE()), DATEADD(day, -23, GETUTCDATE())),
(2, 7, 'Very impressed with the demo. This can be scaled to other cities. We would like to discuss potential collaboration for implementation.', 8.5, 'Client', DATEADD(day, -20, GETUTCDATE()), DATEADD(day, -20, GETUTCDATE())),

-- Feedback for Urdu Speech Recognition
(3, 6, 'ماشاءاللہ! The Urdu speech recognition accuracy is remarkable, especially with Punjabi and Pashto accents. Add Sindhi and Balochi support for broader coverage.', 9.2, 'Supervisor', DATEADD(day, -18, GETUTCDATE()), DATEADD(day, -18, GETUTCDATE())),
(3, 10, 'Jazz is very interested in integrating this with our IVR systems. The accuracy meets our requirements. Let''s discuss commercialization.', 8.8, 'Client', DATEADD(day, -15, GETUTCDATE()), DATEADD(day, -15, GETUTCDATE())),

-- Feedback for Agriculture App
(4, 6, 'شاندار! Very practical solution for Pakistani farmers. The disease detection model works well for local crops. Consider adding cotton leaf curl virus detection.', 8.7, 'Supervisor', DATEADD(day, -13, GETUTCDATE()), DATEADD(day, -13, GETUTCDATE())),

-- Feedback for Healthcare System
(5, 4, 'Good progress so far. The telemedicine module needs more work. Ensure compliance with Pakistan Medical Commission regulations. Add support for Lady Health Workers workflow.', 7.5, 'Supervisor', DATEADD(day, -8, GETUTCDATE()), DATEADD(day, -8, GETUTCDATE())),

-- Feedback for E-Learning Platform
(6, 3, 'The Urdu interface is user-friendly. Add more interactive elements and align the content with Pakistan''s national curriculum. The progress tracking feature is excellent.', 8.0, 'Supervisor', DATEADD(day, -4, GETUTCDATE()), DATEADD(day, -4, GETUTCDATE())),
(6, 8, 'Systems Limited is interested in this platform for corporate training. The LMS features are comprehensive. Let''s schedule a detailed demo for our training department.', 8.3, 'Client', DATEADD(day, -3, GETUTCDATE()), DATEADD(day, -3, GETUTCDATE())),

-- Feedback for Smart Energy
(7, 2, 'Innovative solution for Pakistan''s energy crisis. The load shedding alert feature is very practical. Add support for solar panel monitoring as renewable energy adoption is growing.', 8.5, 'Supervisor', DATEADD(day, -2, GETUTCDATE()), DATEADD(day, -2, GETUTCDATE()));

-- Insert Analyses (Plagiarism and Quality Checks)
INSERT INTO Analyses (ProjectId, AnalysisType, Results, Score, CreatedAt)
VALUES 
(1, 'Plagiarism', 'Low similarity detected (5%). All code appears original. Blockchain implementation uses standard libraries with proper attribution.', 95.0, DATEADD(day, -29, GETUTCDATE())),
(1, 'Quality', 'Excellent code quality. Well-documented, follows best practices, comprehensive unit tests. Security audit passed.', 92.0, DATEADD(day, -29, GETUTCDATE())),

(2, 'Plagiarism', 'Minimal similarity (7%). AI model is custom-trained on Lahore traffic data. Proper citations for reference papers.', 93.0, DATEADD(day, -24, GETUTCDATE())),
(2, 'Quality', 'Very good code structure. API documentation is thorough. Some edge cases need handling for mixed traffic scenarios.', 88.0, DATEADD(day, -24, GETUTCDATE())),

(3, 'Plagiarism', 'Original implementation (6% similarity). Training data and model architecture are properly documented.', 94.0, DATEADD(day, -19, GETUTCDATE())),
(3, 'Quality', 'High-quality implementation. Extensive testing with different Urdu accents. Performance optimization needed for mobile devices.', 89.0, DATEADD(day, -19, GETUTCDATE())),

(4, 'Plagiarism', 'Low plagiarism risk (8%). ML models are trained on local Pakistani agricultural data. References properly cited.', 92.0, DATEADD(day, -14, GETUTCDATE())),
(4, 'Quality', 'Good implementation. User interface is farmer-friendly. Add offline mode for areas with poor internet connectivity.', 85.0, DATEADD(day, -14, GETUTCDATE())),

(5, 'Plagiarism', 'Acceptable similarity (12%). Standard healthcare modules used with customization for Pakistani context.', 88.0, DATEADD(day, -9, GETUTCDATE())),
(5, 'Quality', 'Average code quality. Needs refactoring in telemedicine module. Security measures need enhancement for patient data.', 75.0, DATEADD(day, -9, GETUTCDATE())),

(6, 'Plagiarism', 'Low similarity (9%). Custom LMS features with proper attribution for third-party libraries.', 91.0, DATEADD(day, -5, GETUTCDATE())),
(6, 'Quality', 'Good architecture. The Urdu content management system is well-designed. Add content moderation features.', 84.0, DATEADD(day, -5, GETUTCDATE())),

(7, 'Plagiarism', 'Minimal similarity (6%). IoT implementation is original. Hardware integration properly documented.', 94.0, DATEADD(day, -3, GETUTCDATE())),
(7, 'Quality', 'Excellent IoT architecture. Real-time monitoring is accurate. Consider adding predictive analytics for consumption patterns.', 87.0, DATEADD(day, -3, GETUTCDATE()));

-- Insert Notifications
INSERT INTO Notifications (UserId, Title, Message, Type, IsRead, CreatedAt)
VALUES 
-- For Students
(11, 'Project Approved! 🎉', 'Congratulations! Your E-Voting System project has been approved by Dr. Muhammad Ahmed. Prepare for final presentation.', 'Success', 1, DATEADD(day, -30, GETUTCDATE())),
(12, 'Project Approved! 🎉', 'Great news! Your Smart Traffic Management project has been approved. Schedule your final defense with Dr. Ayesha Malik.', 'Success', 1, DATEADD(day, -25, GETUTCDATE())),
(13, 'Client Feedback Received', 'Jazz Pakistan has provided positive feedback on your Urdu Speech Recognition System. Check the feedback section.', 'Info', 1, DATEADD(day, -15, GETUTCDATE())),
(15, 'Supervisor Feedback', 'Dr. Fatima Zahra has reviewed your Healthcare Management System. Please address the suggested improvements.', 'Warning', 0, DATEADD(day, -8, GETUTCDATE())),
(16, 'Client Interest', 'Systems Limited is interested in your E-Learning Platform! They want to schedule a detailed demo.', 'Success', 0, DATEADD(day, -3, GETUTCDATE())),
(18, 'Project Under Review', 'Your Pakistan Tourism App is currently under review by Dr. Bilal Shahid. You will be notified once the review is complete.', 'Info', 0, DATEADD(day, -2, GETUTCDATE())),
(20, 'Supervisor Assignment Needed', 'Please select a supervisor for your Rickshaw Booking App project to proceed with submission.', 'Warning', 0, DATEADD(day, -5, GETUTCDATE())),

-- For Supervisors
(2, 'New Project Submission', 'Ali Raza has submitted the E-Voting System project for your review. Please provide your feedback.', 'Info', 1, DATEADD(day, -45, GETUTCDATE())),
(3, 'Client Feedback Added', 'TechCorp Pakistan has added feedback on the Smart Traffic Management project you supervise.', 'Info', 1, DATEADD(day, -20, GETUTCDATE())),
(6, 'Project Review Pending', 'Aisha Tariq''s Tourism App project is pending your review. Please complete the review by end of this week.', 'Warning', 0, DATEADD(day, -1, GETUTCDATE())),

-- For Clients
(7, 'Project Demo Available', 'The Smart Traffic Management for Lahore project demo is ready for your review. Contact the team to schedule.', 'Info', 1, DATEADD(day, -22, GETUTCDATE())),
(10, 'New Project Opportunity', 'A new Smart Energy Monitoring project has been assigned for your feedback. Industry collaboration opportunity.', 'Info', 0, DATEADD(day, -10, GETUTCDATE())),

-- For Admin
(1, 'System Status', 'FYP Management System is running smoothly. 12 active projects, 5 approved, 3 in progress, 2 pending review, 3 in draft.', 'Info', 0, GETUTCDATE()),
(1, 'Database Seeded', 'Pakistani seed data has been successfully loaded into the database. All users password is: Password123', 'Success', 0, GETUTCDATE());

GO

-- Display summary of inserted data
SELECT 'Users' AS TableName, COUNT(*) AS RecordCount FROM Users
UNION ALL
SELECT 'Projects', COUNT(*) FROM Projects
UNION ALL
SELECT 'Feedbacks', COUNT(*) FROM Feedbacks
UNION ALL
SELECT 'Analyses', COUNT(*) FROM Analyses
UNION ALL
SELECT 'Notifications', COUNT(*) FROM Notifications;

GO

PRINT '✅ Pakistani seed data inserted successfully!';
PRINT '📊 Summary:';
PRINT '   - 1 Admin (admin@comsats.edu.pk)';
PRINT '   - 5 Supervisors';
PRINT '   - 4 Clients (TechCorp, Systems Ltd, NADRA, Jazz)';
PRINT '   - 12 Students (FA21-BCS, BSE, BIT, BAI)';
PRINT '   - 12 Projects (Pakistani context)';
PRINT '   - 9 Feedbacks';
PRINT '   - 14 Analyses';
PRINT '   - 12+ Notifications';
PRINT '';
PRINT '🔐 All users password: Password123';
PRINT '';
PRINT '✅ Ready to login and test the system!';
GO
