// In-memory data store with sample data for FYP Management System

export const users = [
  {
    id: "1",
    email: "admin@university.edu",
    password: "admin123",
    name: "Dr. Admin User",
    role: "admin",
    department: "Computer Science",
    createdAt: new Date("2024-01-01").toISOString(),
  },
  {
    id: "2",
    email: "supervisor1@university.edu",
    password: "supervisor123",
    name: "Dr. Sarah Johnson",
    role: "supervisor",
    department: "Computer Science",
    expertise: ["Machine Learning", "Data Science", "AI"],
    createdAt: new Date("2024-01-05").toISOString(),
  },
  {
    id: "3",
    email: "supervisor2@university.edu",
    password: "supervisor123",
    name: "Prof. Michael Chen",
    role: "supervisor",
    department: "Software Engineering",
    expertise: ["Web Development", "Cloud Computing", "DevOps"],
    createdAt: new Date("2024-01-05").toISOString(),
  },
  {
    id: "4",
    email: "student1@university.edu",
    password: "student123",
    name: "John Smith",
    role: "student",
    studentId: "STU001",
    department: "Computer Science",
    supervisorId: "2",
    createdAt: new Date("2024-02-01").toISOString(),
  },
  {
    id: "5",
    email: "student2@university.edu",
    password: "student123",
    name: "Emily Davis",
    role: "student",
    studentId: "STU002",
    department: "Software Engineering",
    supervisorId: "3",
    createdAt: new Date("2024-02-01").toISOString(),
  },
  {
    id: "6",
    email: "student3@university.edu",
    password: "student123",
    name: "Alex Wilson",
    role: "student",
    studentId: "STU003",
    department: "Computer Science",
    supervisorId: "2",
    createdAt: new Date("2024-02-15").toISOString(),
  },
  {
    id: "7",
    email: "client1@company.com",
    password: "client123",
    name: "TechCorp Industries",
    role: "client",
    company: "TechCorp Industries",
    createdAt: new Date("2024-01-10").toISOString(),
  },
  {
    id: "8",
    email: "client2@company.com",
    password: "client123",
    name: "InnovateLabs",
    role: "client",
    company: "InnovateLabs",
    createdAt: new Date("2024-01-15").toISOString(),
  },
]

export const projects = [
  {
    id: "1",
    title: "AI-Powered Student Performance Prediction System",
    description:
      "Develop a machine learning system to predict student academic performance based on historical data and behavioral patterns.",
    studentId: "4",
    supervisorId: "2",
    clientId: "7",
    status: "approved",
    submittedAt: new Date("2024-03-01").toISOString(),
    approvedAt: new Date("2024-03-10").toISOString(),
    asIsProcess:
      "Currently, student performance is evaluated only at the end of semester through exams. No early warning system exists for struggling students.",
    toBeProcess:
      "An AI system will continuously analyze student data to provide early predictions and alerts, enabling proactive intervention.",
    progress: 65,
    documents: [
      { name: "Proposal.pdf", uploadedAt: new Date("2024-03-01").toISOString() },
      { name: "Literature_Review.pdf", uploadedAt: new Date("2024-03-15").toISOString() },
    ],
  },
  {
    id: "2",
    title: "Cloud-Based Inventory Management System",
    description: "Build a scalable cloud-based inventory management solution for small and medium enterprises.",
    studentId: "5",
    supervisorId: "3",
    clientId: "8",
    status: "in-progress",
    submittedAt: new Date("2024-03-05").toISOString(),
    approvedAt: new Date("2024-03-12").toISOString(),
    asIsProcess: "Manual inventory tracking using spreadsheets. High error rate and no real-time visibility.",
    toBeProcess: "Automated cloud system with real-time inventory tracking, alerts, and analytics dashboard.",
    progress: 45,
    documents: [{ name: "Proposal.pdf", uploadedAt: new Date("2024-03-05").toISOString() }],
  },
  {
    id: "3",
    title: "Blockchain-Based Academic Credential Verification",
    description: "Create a decentralized system for verifying academic credentials using blockchain technology.",
    studentId: "6",
    supervisorId: "2",
    clientId: null,
    status: "pending",
    submittedAt: new Date("2024-03-20").toISOString(),
    approvedAt: null,
    asIsProcess: "Manual verification process through university registrar. Takes 2-3 weeks for verification.",
    toBeProcess: "Instant verification through blockchain. Immutable records with tamper-proof security.",
    progress: 10,
    documents: [{ name: "Initial_Proposal.pdf", uploadedAt: new Date("2024-03-20").toISOString() }],
  },
]

export const feedback = [
  {
    id: "1",
    projectId: "1",
    supervisorId: "2",
    content:
      "Excellent proposal! The methodology is well-defined. Please consider adding more details about the data preprocessing steps.",
    createdAt: new Date("2024-03-08").toISOString(),
  },
  {
    id: "2",
    projectId: "1",
    supervisorId: "2",
    content:
      "Good progress on the literature review. Make sure to include recent 2024 publications on transformer models.",
    createdAt: new Date("2024-03-18").toISOString(),
  },
  {
    id: "3",
    projectId: "2",
    supervisorId: "3",
    content: "The architecture diagram needs revision. Consider using microservices for better scalability.",
    createdAt: new Date("2024-03-14").toISOString(),
  },
]

export const notifications = [
  {
    id: "1",
    userId: "4",
    message: "Your project proposal has been approved by Dr. Sarah Johnson",
    read: false,
    createdAt: new Date("2024-03-10").toISOString(),
  },
  {
    id: "2",
    userId: "4",
    message: "New feedback received on your project",
    read: true,
    createdAt: new Date("2024-03-18").toISOString(),
  },
  {
    id: "3",
    userId: "6",
    message: "Your project proposal is pending review",
    read: false,
    createdAt: new Date("2024-03-20").toISOString(),
  },
]

export const analyses = [
  {
    id: "1",
    projectId: "1",
    type: "value-added",
    title: "Value-Added Analysis",
    data: {
      valueAddedActivities: ["Predictive model development", "Dashboard creation", "Alert system implementation"],
      nonValueAddedActivities: ["Manual data collection", "Paper-based reporting"],
      valueAddedPercentage: 75,
    },
    createdAt: new Date("2024-03-25").toISOString(),
  },
  {
    id: "2",
    projectId: "1",
    type: "stakeholder",
    title: "Stakeholder Analysis",
    data: {
      stakeholders: [
        { name: "Students", interest: "High", influence: "Medium", strategy: "Keep Informed" },
        { name: "Faculty", interest: "High", influence: "High", strategy: "Manage Closely" },
        { name: "Administration", interest: "Medium", influence: "High", strategy: "Keep Satisfied" },
        { name: "IT Department", interest: "Medium", influence: "Medium", strategy: "Monitor" },
      ],
    },
    createdAt: new Date("2024-03-26").toISOString(),
  },
  {
    id: "3",
    projectId: "1",
    type: "root-cause",
    title: "Root Cause Analysis",
    data: {
      problem: "Late identification of struggling students",
      causes: [
        { category: "Process", items: ["No early warning system", "Delayed grade posting"] },
        { category: "Technology", items: ["Lack of predictive tools", "Siloed data systems"] },
        { category: "People", items: ["Limited advisor capacity", "Student reluctance to seek help"] },
      ],
    },
    createdAt: new Date("2024-03-27").toISOString(),
  },
  {
    id: "4",
    projectId: "2",
    type: "flow",
    title: "Flow Analysis",
    data: {
      currentFlowTime: "48 hours",
      proposedFlowTime: "2 hours",
      bottlenecks: ["Manual data entry", "Approval delays", "Stock counting"],
      improvements: ["Automated scanning", "Real-time updates", "Dashboard alerts"],
    },
    createdAt: new Date("2024-03-28").toISOString(),
  },
]

// Helper functions to manage data
export function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2)
}

export function getUserByEmail(email) {
  return users.find((u) => u.email === email)
}

export function getUserById(id) {
  return users.find((u) => u.id === id)
}

export function getProjectsByStudentId(studentId) {
  return projects.filter((p) => p.studentId === studentId)
}

export function getProjectsBySupervisorId(supervisorId) {
  return projects.filter((p) => p.supervisorId === supervisorId)
}

export function getProjectsByClientId(clientId) {
  return projects.filter((p) => p.clientId === clientId)
}

export function getFeedbackByProjectId(projectId) {
  return feedback.filter((f) => f.projectId === projectId)
}

export function getNotificationsByUserId(userId) {
  return notifications.filter((n) => n.userId === userId)
}

export function getAnalysesByProjectId(projectId) {
  return analyses.filter((a) => a.projectId === projectId)
}
