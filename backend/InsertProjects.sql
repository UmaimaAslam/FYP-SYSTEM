-- Insert Pakistani Projects Only
SET NOCOUNT ON;

INSERT INTO Projects (Title, Description, Status, StudentId, SupervisorId, ClientId, DocumentUrl, SubmittedAt, UpdatedAt) VALUES 
('E-Voting System for Pakistan Elections', 'Development of a secure blockchain-based electronic voting system for Pakistan''s elections with NADRA integration.', 'Approved', 33, 24, 31, 'https://drive.google.com/evoting-project.pdf', DATEADD(day, -45, GETUTCDATE()), DATEADD(day, -60, GETUTCDATE())),
('Smart Traffic Management for Lahore', 'AI-powered traffic management system for Lahore using computer vision and IoT sensors.', 'Approved', 34, 25, 29, 'https://drive.google.com/traffic-lahore.pdf', DATEADD(day, -40, GETUTCDATE()), DATEADD(day, -55, GETUTCDATE())),
('Urdu Speech Recognition System', 'Deep learning-based speech recognition for Urdu language with regional accent support.', 'Approved', 35, 28, 32, 'https://drive.google.com/urdu-speech.pdf', DATEADD(day, -35, GETUTCDATE()), DATEADD(day, -50, GETUTCDATE())),
('Pakistan Agriculture Prediction App', 'Mobile app for Pakistani farmers to predict crop yield and disease detection using AI.', 'Approved', 36, 28, NULL, 'https://drive.google.com/agri-app.pdf', DATEADD(day, -30, GETUTCDATE()), DATEADD(day, -45, GETUTCDATE())),
('Healthcare System for Rural Pakistan', 'Web-based healthcare management for rural health centers with multilingual support.', 'In Progress', 37, 27, NULL, 'https://drive.google.com/healthcare-rural.pdf', DATEADD(day, -20, GETUTCDATE()), DATEADD(day, -35, GETUTCDATE())),
('Online Learning Platform Urdu', 'E-learning platform with Urdu interface aligned with HEC standards.', 'In Progress', 38, 25, 30, 'https://drive.google.com/elearning-urdu.pdf', DATEADD(day, -15, GETUTCDATE()), DATEADD(day, -30, GETUTCDATE())),
('Smart Energy Monitoring', 'IoT energy monitoring for Pakistani homes with load shedding alerts.', 'In Progress', 39, 24, 32, 'https://drive.google.com/smart-energy.pdf', DATEADD(day, -10, GETUTCDATE()), DATEADD(day, -25, GETUTCDATE())),
('Pakistan Tourism Mobile App', 'Tourism app showcasing Pakistan''s northern areas and cultural heritage.', 'Submitted', 40, 28, NULL, 'https://drive.google.com/tourism-app.pdf', DATEADD(day, -5, GETUTCDATE()), DATEADD(day, -20, GETUTCDATE())),
('Halal Food Verification System', 'Blockchain-based halal food certification tracking system.', 'Submitted', 41, 27, 30, 'https://drive.google.com/halal-verify.pdf', DATEADD(day, -3, GETUTCDATE()), DATEADD(day, -18, GETUTCDATE())),
('Rickshaw Booking App', 'Rickshaw booking app for Pakistani cities with JazzCash/Easypaisa integration.', 'Draft', 42, NULL, NULL, NULL, DATEADD(day, -15, GETUTCDATE()), DATEADD(day, -15, GETUTCDATE())),
('Flood Early Warning System', 'AI-powered flood prediction system for Pakistan.', 'Draft', 43, NULL, NULL, NULL, DATEADD(day, -12, GETUTCDATE()), DATEADD(day, -12, GETUTCDATE())),
('Pakistan Job Portal', 'Job portal for fresh graduates with CV builder and interview prep.', 'Draft', 44, NULL, NULL, NULL, DATEADD(day, -10, GETUTCDATE()), DATEADD(day, -10, GETUTCDATE()));

INSERT INTO Feedbacks (ProjectId, ReviewerId, Comments, Rating, Type, CreatedAt) VALUES 
(1, 2, 'بہترین کام! Blockchain implementation is solid. NADRA integration well thought out.', 9.5, 'Supervisor', DATEADD(day, -28, GETUTCDATE())),
(1, 9, 'Excellent project. NADRA is interested in pilot program.', 9.0, 'Client', DATEADD(day, -25, GETUTCDATE())),
(2, 3, 'Outstanding AI model! Consider motorcycle detection for Lahore traffic.', 9.0, 'Supervisor', DATEADD(day, -23, GETUTCDATE())),
(2, 7, 'Very impressed. Can be scaled to other cities.', 8.5, 'Client', DATEADD(day, -20, GETUTCDATE())),
(3, 6, 'ماشاءاللہ! Urdu recognition accuracy is remarkable. Add Sindhi support.', 9.2, 'Supervisor', DATEADD(day, -18, GETUTCDATE())),
(3, 10, 'Jazz wants to integrate with our IVR systems.', 8.8, 'Client', DATEADD(day, -15, GETUTCDATE())),
(4, 6, 'شاندار! Practical for farmers. Add cotton leaf curl virus detection.', 8.7, 'Supervisor', DATEADD(day, -13, GETUTCDATE())),
(5, 5, 'Good progress. Ensure Pakistan Medical Commission compliance.', 7.5, 'Supervisor', DATEADD(day, -8, GETUTCDATE())),
(6, 3, 'Urdu interface user-friendly. Align with national curriculum.', 8.0, 'Supervisor', DATEADD(day, -4, GETUTCDATE())),
(6, 8, 'Systems Limited interested for corporate training.', 8.3, 'Client', DATEADD(day, -3, GETUTCDATE()));

INSERT INTO Analyses (ProjectId, AnalysisType, Results, Score, CreatedAt) VALUES 
(1, 'Plagiarism', 'Low similarity (5%). Original blockchain implementation.', 95.0, DATEADD(day, -29, GETUTCDATE())),
(1, 'Quality', 'Excellent code quality. Well-documented, security audit passed.', 92.0, DATEADD(day, -29, GETUTCDATE())),
(2, 'Plagiarism', 'Minimal similarity (7%). Custom-trained on Lahore data.', 93.0, DATEADD(day, -24, GETUTCDATE())),
(2, 'Quality', 'Very good code structure. API documentation thorough.', 88.0, DATEADD(day, -24, GETUTCDATE())),
(3, 'Plagiarism', 'Original implementation (6%). Training data documented.', 94.0, DATEADD(day, -19, GETUTCDATE())),
(3, 'Quality', 'High-quality. Optimize for mobile devices.', 89.0, DATEADD(day, -19, GETUTCDATE())),
(4, 'Plagiarism', 'Low risk (8%). ML models trained on local data.', 92.0, DATEADD(day, -14, GETUTCDATE())),
(4, 'Quality', 'Good implementation. Add offline mode.', 85.0, DATEADD(day, -14, GETUTCDATE()));

INSERT INTO Notifications (UserId, Title, Message, Type, IsRead, CreatedAt) VALUES 
(11, 'Project Approved! 🎉', 'E-Voting System approved. Prepare final presentation.', 'Success', 1, DATEADD(day, -30, GETUTCDATE())),
(12, 'Project Approved! 🎉', 'Traffic Management approved. Schedule defense.', 'Success', 1, DATEADD(day, -25, GETUTCDATE())),
(13, 'Client Feedback', 'Jazz Pakistan feedback received on Urdu Speech project.', 'Info', 1, DATEADD(day, -15, GETUTCDATE())),
(15, 'Supervisor Feedback', 'Dr. Fatima reviewed Healthcare System. Address improvements.', 'Warning', 0, DATEADD(day, -8, GETUTCDATE())),
(16, 'Client Interest', 'Systems Limited interested in E-Learning Platform!', 'Success', 0, DATEADD(day, -3, GETUTCDATE())),
(18, 'Under Review', 'Tourism App under review by Dr. Bilal Shahid.', 'Info', 0, DATEADD(day, -2, GETUTCDATE())),
(1, 'Database Seeded', 'Pakistani data loaded. Password: Password123!', 'Success', 0, GETUTCDATE());

PRINT '✅ Projects, Feedbacks, Analyses, and Notifications inserted!';
