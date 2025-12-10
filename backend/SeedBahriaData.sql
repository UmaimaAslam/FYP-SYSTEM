-- Clear existing data
DELETE FROM Notifications;
DELETE FROM Analyses;
DELETE FROM Feedbacks;
DELETE FROM Projects;
DELETE FROM Users;

-- Reset identity seeds
DBCC CHECKIDENT ('Users', RESEED, 0);
DBCC CHECKIDENT ('Projects', RESEED, 0);
DBCC CHECKIDENT ('Feedbacks', RESEED, 0);
DBCC CHECKIDENT ('Analyses', RESEED, 0);
DBCC CHECKIDENT ('Notifications', RESEED, 0);

-- Insert Users (Bahria University)
SET IDENTITY_INSERT Users ON;

-- Admin
INSERT INTO Users (Id, Name, Email, PasswordHash, Role, Department, StudentId, CreatedAt, UpdatedAt)
VALUES 
(1, 'Dr. Hassan Ahmed', 'admin@bahria.edu.pk', '$2a$11$.p6D/FboOjIViHDpbGmcm.I2hPpl3DMKp/X7NoH4vk5Oj.zOqN9ru', 'Admin', 'Computer Science', NULL, GETDATE(), GETDATE());

-- Coordinator
INSERT INTO Users (Id, Name, Email, PasswordHash, Role, Department, StudentId, CreatedAt, UpdatedAt)
VALUES 
(2, 'Dr. Ayesha Malik', 'coordinator@bahria.edu.pk', '$2a$11$.p6D/FboOjIViHDpbGmcm.I2hPpl3DMKp/X7NoH4vk5Oj.zOqN9ru', 'Coordinator', 'Software Engineering', NULL, GETDATE(), GETDATE());

-- Supervisors
INSERT INTO Users (Id, Name, Email, PasswordHash, Role, Department, StudentId, CreatedAt, UpdatedAt)
VALUES 
(3, 'Dr. Muhammad Ali Khan', 'ali.khan@bahria.edu.pk', '$2a$11$.p6D/FboOjIViHDpbGmcm.I2hPpl3DMKp/X7NoH4vk5Oj.zOqN9ru', 'Supervisor', 'Computer Science', NULL, GETDATE(), GETDATE()),
(4, 'Dr. Fatima Hassan', 'fatima.hassan@bahria.edu.pk', '$2a$11$.p6D/FboOjIViHDpbGmcm.I2hPpl3DMKp/X7NoH4vk5Oj.zOqN9ru', 'Supervisor', 'Software Engineering', NULL, GETDATE(), GETDATE()),
(5, 'Prof. Ahmed Raza', 'ahmed.raza@bahria.edu.pk', '$2a$11$.p6D/FboOjIViHDpbGmcm.I2hPpl3DMKp/X7NoH4vk5Oj.zOqN9ru', 'Supervisor', 'Artificial Intelligence', NULL, GETDATE(), GETDATE()),
(6, 'Dr. Sara Iqbal', 'sara.iqbal@bahria.edu.pk', '$2a$11$.p6D/FboOjIViHDpbGmcm.I2hPpl3DMKp/X7NoH4vk5Oj.zOqN9ru', 'Supervisor', 'Cyber Security', NULL, GETDATE(), GETDATE()),
(7, 'Prof. Usman Sheikh', 'usman.sheikh@bahria.edu.pk', '$2a$11$.p6D/FboOjIViHDpbGmcm.I2hPpl3DMKp/X7NoH4vk5Oj.zOqN9ru', 'Supervisor', 'Data Science', NULL, GETDATE(), GETDATE());

-- Clients
INSERT INTO Users (Id, Name, Email, PasswordHash, Role, Department, StudentId, CreatedAt, UpdatedAt)
VALUES 
(8, 'Naveed Malik', 'naveed.malik@systems.com.pk', '$2a$11$.p6D/FboOjIViHDpbGmcm.I2hPpl3DMKp/X7NoH4vk5Oj.zOqN9ru', 'Client', NULL, NULL, GETDATE(), GETDATE()),
(9, 'Hina Zafar', 'hina.zafar@techpk.com', '$2a$11$.p6D/FboOjIViHDpbGmcm.I2hPpl3DMKp/X7NoH4vk5Oj.zOqN9ru', 'Client', NULL, NULL, GETDATE(), GETDATE()),
(10, 'Bilal Ahmed', 'bilal.ahmed@innovate.pk', '$2a$11$.p6D/FboOjIViHDpbGmcm.I2hPpl3DMKp/X7NoH4vk5Oj.zOqN9ru', 'Client', NULL, NULL, GETDATE(), GETDATE()),
(11, 'Sana Khan', 'sana.khan@digitalwave.pk', '$2a$11$.p6D/FboOjIViHDpbGmcm.I2hPpl3DMKp/X7NoH4vk5Oj.zOqN9ru', 'Client', NULL, NULL, GETDATE(), GETDATE());

-- Students
INSERT INTO Users (Id, Name, Email, PasswordHash, Role, Department, StudentId, CreatedAt, UpdatedAt)
VALUES 
(12, 'Muhammad Hamza Ali', 'hamza.ali@bahria.edu.pk', '$2a$11$.p6D/FboOjIViHDpbGmcm.I2hPpl3DMKp/X7NoH4vk5Oj.zOqN9ru', 'Student', 'Computer Science', '01-134-211-045', GETDATE(), GETDATE()),
(13, 'Ayesha Noor', 'ayesha.noor@bahria.edu.pk', '$2a$11$.p6D/FboOjIViHDpbGmcm.I2hPpl3DMKp/X7NoH4vk5Oj.zOqN9ru', 'Student', 'Software Engineering', '01-134-211-046', GETDATE(), GETDATE()),
(14, 'Hassan Tariq', 'hassan.tariq@bahria.edu.pk', '$2a$11$.p6D/FboOjIViHDpbGmcm.I2hPpl3DMKp/X7NoH4vk5Oj.zOqN9ru', 'Student', 'Artificial Intelligence', '01-134-211-047', GETDATE(), GETDATE()),
(15, 'Zainab Ahmed', 'zainab.ahmed@bahria.edu.pk', '$2a$11$.p6D/FboOjIViHDpbGmcm.I2hPpl3DMKp/X7NoH4vk5Oj.zOqN9ru', 'Student', 'Cyber Security', '01-134-211-048', GETDATE(), GETDATE()),
(16, 'Ali Raza', 'ali.raza@bahria.edu.pk', '$2a$11$.p6D/FboOjIViHDpbGmcm.I2hPpl3DMKp/X7NoH4vk5Oj.zOqN9ru', 'Student', 'Data Science', '01-134-211-049', GETDATE(), GETDATE()),
(17, 'Maham Fatima', 'maham.fatima@bahria.edu.pk', '$2a$11$.p6D/FboOjIViHDpbGmcm.I2hPpl3DMKp/X7NoH4vk5Oj.zOqN9ru', 'Student', 'Computer Science', '01-134-211-050', GETDATE(), GETDATE()),
(18, 'Usman Khalid', 'usman.khalid@bahria.edu.pk', '$2a$11$.p6D/FboOjIViHDpbGmcm.I2hPpl3DMKp/X7NoH4vk5Oj.zOqN9ru', 'Student', 'Software Engineering', '01-134-211-051', GETDATE(), GETDATE()),
(19, 'Fatima Zahra', 'fatima.zahra@bahria.edu.pk', '$2a$11$.p6D/FboOjIViHDpbGmcm.I2hPpl3DMKp/X7NoH4vk5Oj.zOqN9ru', 'Student', 'Artificial Intelligence', '01-134-211-052', GETDATE(), GETDATE()),
(20, 'Ahmed Hassan', 'ahmed.hassan@bahria.edu.pk', '$2a$11$.p6D/FboOjIViHDpbGmcm.I2hPpl3DMKp/X7NoH4vk5Oj.zOqN9ru', 'Student', 'Cyber Security', '01-134-211-053', GETDATE(), GETDATE()),
(21, 'Hira Malik', 'hira.malik@bahria.edu.pk', '$2a$11$.p6D/FboOjIViHDpbGmcm.I2hPpl3DMKp/X7NoH4vk5Oj.zOqN9ru', 'Student', 'Data Science', '01-134-211-054', GETDATE(), GETDATE()),
(22, 'Bilal Sheikh', 'bilal.sheikh@bahria.edu.pk', '$2a$11$.p6D/FboOjIViHDpbGmcm.I2hPpl3DMKp/X7NoH4vk5Oj.zOqN9ru', 'Student', 'Computer Science', '01-134-211-055', GETDATE(), GETDATE()),
(23, 'Sana Riaz', 'sana.riaz@bahria.edu.pk', '$2a$11$.p6D/FboOjIViHDpbGmcm.I2hPpl3DMKp/X7NoH4vk5Oj.zOqN9ru', 'Student', 'Software Engineering', '01-134-211-056', GETDATE(), GETDATE());

SET IDENTITY_INSERT Users OFF;

-- Insert Projects (Bahria University FYP Projects)
SET IDENTITY_INSERT Projects ON;

INSERT INTO Projects (Id, Title, Description, Status, StudentId, SupervisorId, ClientId, DocumentUrl, SubmittedAt, ApprovedAt, CompletedAt, UpdatedAt)
VALUES 
-- Approved & In Progress Projects
(1, 'Smart Traffic Management System for Karachi', 'AI-powered traffic management system using computer vision to analyze traffic patterns and optimize signal timings for Karachi''s main roads. Includes real-time monitoring and predictive analytics.', 'In Progress', 12, 3, 8, 'https://drive.google.com/doc/traffic-karachi', DATEADD(day, -45, GETDATE()), DATEADD(day, -40, GETDATE()), NULL, GETDATE()),

(2, 'Urdu Speech Recognition System', 'Deep learning-based speech recognition system specifically trained for Urdu language with support for various Pakistani accents. Aims to improve accessibility for Urdu speakers.', 'In Progress', 13, 4, NULL, 'https://drive.google.com/doc/urdu-speech', DATEADD(day, -40, GETDATE()), DATEADD(day, -35, GETDATE()), NULL, GETDATE()),

(3, 'E-Commerce Platform for Pakistani SMEs', 'Complete e-commerce solution tailored for Pakistani small and medium enterprises with integrated payment gateways (JazzCash, EasyPaisa), multilingual support (Urdu/English), and logistics integration.', 'In Progress', 14, 5, 9, 'https://drive.google.com/doc/ecommerce-sme', DATEADD(day, -38, GETDATE()), DATEADD(day, -33, GETDATE()), NULL, GETDATE()),

(4, 'Blockchain-Based Land Registry System', 'Secure and transparent land registry system using blockchain technology to eliminate fraud and streamline property transactions in Pakistan. Prototype for Islamabad administration.', 'In Progress', 15, 6, 10, 'https://drive.google.com/doc/blockchain-land', DATEADD(day, -35, GETDATE()), DATEADD(day, -30, GETDATE()), NULL, GETDATE()),

(5, 'Healthcare Management System for Rural Areas', 'Mobile-first healthcare management system designed for rural Pakistan with offline capabilities, telemedicine features, and patient record management in Urdu and English.', 'Approved', 16, 7, 11, 'https://drive.google.com/doc/healthcare-rural', DATEADD(day, -30, GETDATE()), DATEADD(day, -25, GETDATE()), NULL, GETDATE()),

(6, 'Smart Agriculture Monitoring System', 'IoT-based solution for monitoring soil moisture, temperature, and crop health in Pakistani farms. Includes mobile app with recommendations in Urdu for farmers.', 'Approved', 17, 3, 8, 'https://drive.google.com/doc/smart-agriculture', DATEADD(day, -28, GETDATE()), DATEADD(day, -23, GETDATE()), NULL, GETDATE()),

-- Submitted/Pending Projects
(7, 'Online Education Platform with AI Tutoring', 'Comprehensive online learning platform for Pakistani students with AI-powered personalized tutoring, Urdu content support, and affordable pricing model for local market.', 'Submitted', 18, 4, NULL, 'https://drive.google.com/doc/edu-platform', DATEADD(day, -5, GETDATE()), NULL, NULL, GETDATE()),

(8, 'Cybersecurity Threat Detection System', 'Machine learning-based system for detecting and preventing cyber threats in Pakistani organizations. Includes real-time monitoring, threat intelligence, and incident response capabilities.', 'Pending', 19, 6, 9, 'https://drive.google.com/doc/cyber-threat', DATEADD(day, -3, GETDATE()), NULL, NULL, GETDATE()),

(9, 'Smart City Waste Management System', 'IoT-enabled waste management solution for Islamabad and Rawalpindi with smart bins, route optimization for collection trucks, and citizen reporting mobile app.', 'Submitted', 20, 3, 10, 'https://drive.google.com/doc/waste-management', DATEADD(day, -7, GETDATE()), NULL, NULL, GETDATE()),

(10, 'Real-Time Public Transport Tracking App', 'Mobile application for tracking real-time location and schedules of public transport in Lahore and Karachi. Includes route planning, fare calculation, and crowd density information.', 'Pending', 21, 5, NULL, 'https://drive.google.com/doc/transport-tracking', DATEADD(day, -2, GETDATE()), NULL, NULL, GETDATE()),

-- Draft Projects
(11, 'AI-Powered Student Performance Analytics', 'Advanced analytics platform for educational institutions to track and predict student performance using machine learning. Provides personalized recommendations for improvement.', 'Draft', 22, NULL, NULL, NULL, NULL, NULL, NULL, GETDATE()),

(12, 'Digital Payment Solution for Small Vendors', 'QR code-based digital payment system specifically designed for small Pakistani vendors and street merchants. Integration with existing mobile wallets and low transaction fees.', 'Draft', 23, NULL, NULL, NULL, NULL, NULL, NULL, GETDATE());

SET IDENTITY_INSERT Projects OFF;

-- Insert Feedbacks
SET IDENTITY_INSERT Feedbacks ON;

INSERT INTO Feedbacks (Id, ProjectId, ReviewerId, Comments, Rating, Type, CreatedAt)
VALUES 
-- Project 1 Feedbacks
(1, 1, 3, 'بہترین پیشرفت! The algorithm implementation for traffic pattern recognition is impressive. Focus more on real-world testing with actual traffic data from Karachi.', 5, 'Progress Review', DATEADD(day, -35, GETDATE())),
(2, 1, 8, 'As a client, I''m very satisfied with the prototype. The dashboard provides excellent insights. Please add more customization options for different intersection types.', 4, 'Client Feedback', DATEADD(day, -30, GETDATE())),
(3, 1, 2, 'Excellent work by the student. The project aligns perfectly with smart city initiatives. Recommended for continuation to Phase 2.', 5, 'Coordinator Review', DATEADD(day, -28, GETDATE())),

-- Project 2 Feedbacks
(4, 2, 4, 'The Urdu speech recognition accuracy has improved significantly to 87%. Good work on handling different accents. Next, work on real-time processing optimization.', 4, 'Progress Review', DATEADD(day, -32, GETDATE())),
(5, 2, 2, 'Innovative approach to a challenging problem. The dataset collection methodology is well-documented. Continue with the current trajectory.', 5, 'Coordinator Review', DATEADD(day, -27, GETDATE())),

-- Project 3 Feedbacks
(6, 3, 5, 'Outstanding e-commerce platform! The integration of local payment methods is seamless. Work on improving the mobile app responsiveness.', 5, 'Progress Review', DATEADD(day, -30, GETDATE())),
(7, 3, 9, 'The platform meets our SME requirements perfectly. The Urdu interface is user-friendly. Looking forward to beta testing with actual vendors.', 5, 'Client Feedback', DATEADD(day, -25, GETDATE())),

-- Project 4 Feedbacks
(8, 4, 6, 'Blockchain implementation is solid. Smart contracts are well-designed for land registry use case. Enhance the user authentication module.', 4, 'Progress Review', DATEADD(day, -28, GETDATE())),
(9, 4, 10, 'This has potential to revolutionize land management in Pakistan. The transparency features are exactly what we need. Security audit is required before pilot.', 5, 'Client Feedback', DATEADD(day, -23, GETDATE())),

-- Project 5 Feedbacks
(10, 5, 7, 'Excellent consideration of rural healthcare challenges. Offline functionality is crucial. The UI is simple and accessible. Ready for field testing.', 5, 'Progress Review', DATEADD(day, -24, GETDATE())),
(11, 5, 11, 'As a healthcare provider, this system addresses real pain points. The multilingual support is essential. We''re ready to pilot this in our clinics.', 5, 'Client Feedback', DATEADD(day, -20, GETDATE())),

-- Project 6 Feedbacks
(12, 6, 3, 'IoT sensor integration is working well. Data collection and analysis modules are robust. Add weather prediction integration for better recommendations.', 4, 'Progress Review', DATEADD(day, -22, GETDATE())),
(13, 6, 8, 'Farmers can greatly benefit from this system. The Urdu interface makes it accessible. Consider adding market price information feature.', 5, 'Client Feedback', DATEADD(day, -18, GETDATE())),

-- Project 7 Feedbacks
(14, 7, 4, 'Strong proposal with clear objectives. The AI tutoring concept is well-explained. Need more details on content creation strategy and scalability.', 4, 'Proposal Review', DATEADD(day, -4, GETDATE())),

-- Project 8 Feedbacks
(15, 8, 6, 'Comprehensive threat detection approach. The machine learning models are appropriate. Add more details about Pakistani-specific threat landscape.', 4, 'Proposal Review', DATEADD(day, -2, GETDATE())),

-- Project 9 Feedbacks
(16, 9, 3, 'Smart waste management is much needed. Good integration of IoT and routing algorithms. Clarify the implementation timeline and budget.', 4, 'Proposal Review', DATEADD(day, -6, GETDATE())),
(17, 9, 10, 'This aligns with our smart city vision. The citizen engagement aspect through mobile app is excellent. We''re interested in pilot program.', 5, 'Client Feedback', DATEADD(day, -5, GETDATE()));

SET IDENTITY_INSERT Feedbacks OFF;

-- Insert Analyses
SET IDENTITY_INSERT Analyses ON;

INSERT INTO Analyses (Id, ProjectId, AnalysisType, Score, Results, CreatedAt)
VALUES 
(1, 1, 'Plagiarism Check', 95, 'Pass - Original work with proper citations. Minor similarities found only in literature review section which is expected.', DATEADD(day, -40, GETDATE())),
(2, 1, 'Code Quality', 88, 'Good - Well-structured code with proper documentation. Code follows industry best practices. Some optimization opportunities identified.', DATEADD(day, -35, GETDATE())),
(3, 2, 'Plagiarism Check', 92, 'Pass - Highly original research. Proper attribution to existing Urdu NLP datasets.', DATEADD(day, -35, GETDATE())),
(4, 2, 'Technical Review', 90, 'Excellent - Strong technical foundation. Deep learning architecture is well-designed for Urdu speech recognition challenges.', DATEADD(day, -32, GETDATE())),
(5, 3, 'Plagiarism Check', 94, 'Pass - Original implementation. Standard e-commerce patterns used appropriately.', DATEADD(day, -33, GETDATE())),
(6, 3, 'Security Audit', 85, 'Good - Payment integration security is solid. Recommend additional penetration testing before production deployment.', DATEADD(day, -30, GETDATE())),
(7, 4, 'Plagiarism Check', 96, 'Pass - Novel blockchain application for Pakistani context. Excellent originality.', DATEADD(day, -30, GETDATE())),
(8, 4, 'Technical Review', 92, 'Excellent - Blockchain architecture is robust. Smart contract logic is well-implemented with proper error handling.', DATEADD(day, -28, GETDATE())),
(9, 5, 'Plagiarism Check', 93, 'Pass - Original design focused on rural healthcare. Proper citations for medical protocols.', DATEADD(day, -25, GETDATE())),
(10, 5, 'Usability Study', 91, 'Excellent - User interface tested with rural users. Excellent feedback on accessibility and ease of use.', DATEADD(day, -23, GETDATE())),
(11, 6, 'Plagiarism Check', 91, 'Pass - Original IoT implementation. Standard agricultural sensor practices followed.', DATEADD(day, -23, GETDATE())),
(12, 6, 'Technical Review', 87, 'Good - IoT sensor network well-designed. Data analytics module provides valuable insights for farmers.', DATEADD(day, -20, GETDATE()));

SET IDENTITY_INSERT Analyses OFF;

-- Insert Notifications
SET IDENTITY_INSERT Notifications ON;

INSERT INTO Notifications (Id, UserId, Title, Message, Type, IsRead, CreatedAt)
VALUES 
-- Student notifications
(1, 12, 'Project Approved', 'Your project "Smart Traffic Management System for Karachi" has been approved by the coordinator!', 'Success', 1, DATEADD(day, -40, GETDATE())),
(2, 12, 'New Feedback', 'Dr. Muhammad Ali Khan has provided feedback on your project progress.', 'Info', 1, DATEADD(day, -35, GETDATE())),
(3, 13, 'Project Approved', 'Your project "Urdu Speech Recognition System" has been approved!', 'Success', 1, DATEADD(day, -35, GETDATE())),
(4, 14, 'Project Approved', 'Your project "E-Commerce Platform for Pakistani SMEs" has been approved!', 'Success', 1, DATEADD(day, -33, GETDATE())),
(5, 15, 'Project Approved', 'Your project "Blockchain-Based Land Registry System" has been approved!', 'Success', 1, DATEADD(day, -30, GETDATE())),
(6, 16, 'Project Approved', 'Your project "Healthcare Management System for Rural Areas" has been approved!', 'Success', 1, DATEADD(day, -25, GETDATE())),
(7, 17, 'Project Approved', 'Your project "Smart Agriculture Monitoring System" has been approved!', 'Success', 1, DATEADD(day, -23, GETDATE())),
(8, 18, 'Project Submitted', 'Your project proposal has been submitted successfully. Waiting for supervisor review.', 'Info', 0, DATEADD(day, -5, GETDATE())),
(9, 19, 'Project Submitted', 'Your project proposal is under review by Dr. Sara Iqbal.', 'Info', 0, DATEADD(day, -3, GETDATE())),
(10, 20, 'Project Submitted', 'Your project has been submitted. Coordinator will review it soon.', 'Info', 0, DATEADD(day, -7, GETDATE())),

-- Supervisor notifications
(11, 3, 'New Project Submission', 'Muhammad Hamza Ali has submitted a project proposal for your review.', 'Info', 1, DATEADD(day, -45, GETDATE())),
(12, 4, 'New Feedback Request', 'Ayesha Noor is requesting your feedback on project progress.', 'Info', 1, DATEADD(day, -10, GETDATE())),
(13, 5, 'Project Milestone', 'Hassan Tariq has completed Phase 1 of the E-Commerce platform.', 'Info', 0, DATEADD(day, -5, GETDATE())),

-- Coordinator notifications
(14, 2, 'New Project Approval Required', '3 projects are waiting for your approval.', 'Warning', 0, DATEADD(day, -2, GETDATE())),
(15, 2, 'Monthly Report Due', 'Monthly FYP progress report is due in 5 days.', 'Warning', 0, DATEADD(day, -1, GETDATE())),

-- Client notifications
(16, 8, 'Project Update', 'Smart Traffic Management System has reached milestone 2. Review requested.', 'Info', 0, DATEADD(day, -3, GETDATE())),
(17, 9, 'Project Update', 'E-Commerce Platform beta version is ready for your testing.', 'Info', 0, DATEADD(day, -2, GETDATE()));

SET IDENTITY_INSERT Notifications OFF;

GO

-- Verify data
SELECT 'Users' AS TableName, COUNT(*) AS Count FROM Users
UNION ALL
SELECT 'Projects', COUNT(*) FROM Projects
UNION ALL
SELECT 'Feedbacks', COUNT(*) FROM Feedbacks
UNION ALL
SELECT 'Analyses', COUNT(*) FROM Analyses
UNION ALL
SELECT 'Notifications', COUNT(*) FROM Notifications;

-- Show sample data
SELECT 'Students:' AS Info;
SELECT Name, Email, StudentId, Department FROM Users WHERE Role = 'Student';

SELECT 'Supervisors:' AS Info;
SELECT Name, Email, Department FROM Users WHERE Role = 'Supervisor';

SELECT 'Projects:' AS Info;
SELECT p.Title, p.Status, s.Name AS Student, sup.Name AS Supervisor 
FROM Projects p
JOIN Users s ON p.StudentId = s.Id
LEFT JOIN Users sup ON p.SupervisorId = sup.Id;
