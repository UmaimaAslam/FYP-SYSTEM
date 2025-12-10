// Mock data for testing when .NET backend is not available
// This simulates API responses - remove this when connecting to real backend

export const MOCK_USERS = [
  { id: "1", name: "Admin User", email: "admin@university.edu", role: "Admin", department: "IT" },
  {
    id: "2",
    name: "Dr. Sarah Johnson",
    email: "supervisor1@university.edu",
    role: "Supervisor",
    department: "Computer Science",
  },
  {
    id: "3",
    name: "Prof. Michael Chen",
    email: "supervisor2@university.edu",
    role: "Supervisor",
    department: "Information Technology",
  },
  {
    id: "4",
    name: "John Smith",
    email: "student1@university.edu",
    role: "Student",
    studentId: "STU001",
    department: "Computer Science",
  },
  {
    id: "5",
    name: "Emily Davis",
    email: "student2@university.edu",
    role: "Student",
    studentId: "STU002",
    department: "Computer Science",
  },
  {
    id: "6",
    name: "Alex Brown",
    email: "student3@university.edu",
    role: "Student",
    studentId: "STU003",
    department: "Information Technology",
  },
  { id: "7", name: "TechCorp Inc.", email: "client1@company.com", role: "Client", company: "TechCorp Inc." },
  { id: "8", name: "DataSoft Solutions", email: "client2@company.com", role: "Client", company: "DataSoft Solutions" },
]

export const MOCK_PROJECTS = [
  {
    id: "1",
    title: "AI-Powered Student Attendance System",
    description:
      "A facial recognition-based attendance system using machine learning to automate student attendance tracking in classrooms.",
    studentId: "4",
    studentName: "John Smith",
    supervisorId: "2",
    supervisorName: "Dr. Sarah Johnson",
    clientId: "7",
    clientName: "TechCorp Inc.",
    status: "In Progress",
    submittedAt: "2024-09-15T10:00:00Z",
    asIsProcess: "Manual attendance taking using paper sheets, prone to errors and time-consuming",
    toBeProcess: "Automated facial recognition system that marks attendance in real-time",
    valueAddedAnalysis: "Reduces attendance time from 10 minutes to 30 seconds per class",
    stakeholderAnalysis: "Students, Teachers, Administration, IT Department",
    rootCauseAnalysis: "Manual process leads to proxy attendance and data entry errors",
    flowAnalysis: "Student enters -> Camera captures -> AI processes -> Attendance marked -> Notification sent",
  },
  {
    id: "2",
    title: "Smart Campus Navigation App",
    description:
      "A mobile application that helps students and visitors navigate the university campus with indoor positioning.",
    studentId: "5",
    studentName: "Emily Davis",
    supervisorId: "2",
    supervisorName: "Dr. Sarah Johnson",
    clientId: null,
    clientName: null,
    status: "Pending Review",
    submittedAt: "2024-10-01T14:30:00Z",
    asIsProcess: "Physical maps and asking for directions",
    toBeProcess: "Real-time GPS and indoor positioning with turn-by-turn navigation",
    valueAddedAnalysis: "Saves average 15 minutes per visitor finding locations",
    stakeholderAnalysis: "Students, Visitors, Security, Facilities Management",
    rootCauseAnalysis: "Large campus with complex building layouts causes confusion",
    flowAnalysis: "User opens app -> Selects destination -> Route calculated -> Navigation begins -> Arrival confirmed",
  },
  {
    id: "3",
    title: "Library Resource Management System",
    description:
      "A comprehensive system for managing library resources, book reservations, and digital content access.",
    studentId: "6",
    studentName: "Alex Brown",
    supervisorId: "3",
    supervisorName: "Prof. Michael Chen",
    clientId: "8",
    clientName: "DataSoft Solutions",
    status: "Approved",
    submittedAt: "2024-08-20T09:00:00Z",
    approvedAt: "2024-08-25T11:00:00Z",
    asIsProcess: "Manual book tracking with spreadsheets and physical cards",
    toBeProcess: "Digital catalog with online reservations and automated reminders",
    valueAddedAnalysis: "Increases book utilization by 40% and reduces lost books by 60%",
    stakeholderAnalysis: "Students, Librarians, Faculty, Administration",
    rootCauseAnalysis: "Outdated tracking system leads to lost books and long wait times",
    flowAnalysis:
      "User searches -> Book located -> Reservation made -> Notification sent -> Book collected -> Return tracked",
  },
]

export const MOCK_FEEDBACK = [
  {
    id: "1",
    projectId: "1",
    fromUserId: "2",
    fromUserName: "Dr. Sarah Johnson",
    fromUserRole: "Supervisor",
    content: "Excellent progress on the facial recognition module. Please ensure you document the accuracy metrics.",
    createdAt: "2024-10-15T10:00:00Z",
  },
  {
    id: "2",
    projectId: "1",
    fromUserId: "7",
    fromUserName: "TechCorp Inc.",
    fromUserRole: "Client",
    content: "We would like to see a demo of the current progress by end of this month.",
    createdAt: "2024-10-18T14:30:00Z",
  },
  {
    id: "3",
    projectId: "2",
    fromUserId: "2",
    fromUserName: "Dr. Sarah Johnson",
    fromUserRole: "Supervisor",
    content:
      "The proposal looks promising. Please provide more details on the indoor positioning technology you plan to use.",
    createdAt: "2024-10-05T09:00:00Z",
  },
]

export const MOCK_NOTIFICATIONS = [
  {
    id: "1",
    userId: "4",
    title: "Feedback Received",
    message: "Dr. Sarah Johnson provided feedback on your project",
    read: false,
    createdAt: "2024-10-18T14:30:00Z",
  },
  {
    id: "2",
    userId: "4",
    title: "Client Update",
    message: "TechCorp Inc. requested a demo",
    read: false,
    createdAt: "2024-10-18T15:00:00Z",
  },
  {
    id: "3",
    userId: "5",
    title: "Review Pending",
    message: "Your proposal is pending supervisor review",
    read: true,
    createdAt: "2024-10-01T14:35:00Z",
  },
]

// Mock API handler for demo mode
export const mockApiHandler = {
  login: (email, password) => {
    const user = MOCK_USERS.find((u) => u.email === email)
    if (user && password === "demo123") {
      return { token: "mock-jwt-token", user }
    }
    throw new Error("Invalid credentials")
  },
  getProjects: () => MOCK_PROJECTS,
  getProjectById: (id) => MOCK_PROJECTS.find((p) => p.id === id),
  getProjectsByStudent: (studentId) => MOCK_PROJECTS.filter((p) => p.studentId === studentId),
  getProjectsBySupervisor: (supervisorId) => MOCK_PROJECTS.filter((p) => p.supervisorId === supervisorId),
  getProjectsByClient: (clientId) => MOCK_PROJECTS.filter((p) => p.clientId === clientId),
  getFeedbackByProject: (projectId) => MOCK_FEEDBACK.filter((f) => f.projectId === projectId),
  getNotificationsByUser: (userId) => MOCK_NOTIFICATIONS.filter((n) => n.userId === userId),
  getUsers: () => MOCK_USERS,
  getUserById: (id) => MOCK_USERS.find((u) => u.id === id),
}
