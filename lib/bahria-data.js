// Centralized data source for Bahria University FYP Management System

export const BAHRIA_UNIVERSITY = {
  name: "Bahria University",
  domain: "bahria.edu.pk",
  
  departments: [
    "Computer Science",
    "Software Engineering",
    "Information Technology",
    "Cyber Security",
    "Data Science",
    "Artificial Intelligence",
    "Computer Engineering",
    "Electrical Engineering",
    "Electronics Engineering",
    "Telecommunication Engineering",
    "Mechanical Engineering",
    "Civil Engineering",
    "Business Administration",
    "Management Sciences",
    "Commerce",
    "Law",
    "Mass Communication",
    "Psychology",
    "International Relations",
    "English Literature",
  ],

  roles: [
    { value: "Student", label: "Student", description: "Submit FYP proposals and manage projects" },
    { value: "Supervisor", label: "Supervisor", description: "Guide students and review projects" },
    { value: "Coordinator", label: "Coordinator", description: "Coordinate FYP program and approve projects" },
    { value: "Client", label: "Client", description: "Industry partner providing project requirements" },
    { value: "Admin", label: "Admin", description: "Full system administration access" },
  ],

  sampleStudentIds: [
    "01-134-211-045",
    "01-134-211-046",
    "01-134-211-047",
    "02-134-211-048",
  ],

  sampleEmails: [
    "student@bahria.edu.pk",
    "supervisor@bahria.edu.pk",
    "coordinator@bahria.edu.pk",
  ],

  sampleNames: [
    "Muhammad Ali Ahmed",
    "Fatima Hassan Khan",
    "Ahmed Raza Sheikh",
    "Ayesha Malik",
    "Hassan Ali Zaidi",
    "Sara Khan",
  ],

  projectCategories: [
    "Web Development",
    "Mobile Application",
    "Machine Learning",
    "Artificial Intelligence",
    "IoT & Embedded Systems",
    "Cyber Security",
    "Data Analytics",
    "Enterprise System",
    "Game Development",
    "Blockchain",
    "Cloud Computing",
    "AR/VR",
  ],

  projectStatuses: [
    { value: "Draft", label: "Draft", color: "gray" },
    { value: "Submitted", label: "Submitted", color: "orange" },
    { value: "Pending", label: "Pending", color: "yellow" },
    { value: "Approved", label: "Approved", color: "green" },
    { value: "Rejected", label: "Rejected", color: "red" },
    { value: "In Progress", label: "In Progress", color: "blue" },
    { value: "Completed", label: "Completed", color: "purple" },
  ],
}

// Helper functions
export const getDepartments = () => BAHRIA_UNIVERSITY.departments

export const getRoles = (exclude = []) => 
  BAHRIA_UNIVERSITY.roles.filter(role => !exclude.includes(role.value))

export const getPublicRoles = () => 
  getRoles(["Admin", "Client"])

export const getAdminRoles = () => 
  BAHRIA_UNIVERSITY.roles

export const getCoordinatorRoles = () => 
  getRoles(["Admin"])

export const getProjectStatuses = () => 
  BAHRIA_UNIVERSITY.projectStatuses

export const formatEmail = (name) => {
  const cleanName = name.toLowerCase().trim().replace(/\s+/g, ".")
  return `${cleanName}@${BAHRIA_UNIVERSITY.domain}`
}

export const validateBahriaEmail = (email) => {
  return email.toLowerCase().endsWith(`@${BAHRIA_UNIVERSITY.domain}`)
}
