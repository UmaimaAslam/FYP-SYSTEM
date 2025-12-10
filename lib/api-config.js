// API Configuration for connecting to your .NET backend
// Change this URL to point to your ASP.NET Core Web API

export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api"

// API Endpoints - these match typical ASP.NET Core Web API conventions
export const API_ENDPOINTS = {
  // Auth
  LOGIN: "/auth/login",
  LOGOUT: "/auth/logout",
  REGISTER: "/auth/register",
  REFRESH_TOKEN: "/auth/refresh",

  // Users
  USERS: "/users",
  USER_BY_ID: (id) => `/users/${id}`,

  // Projects/FYP Submissions
  PROJECTS: "/projects",
  PROJECT_BY_ID: (id) => `/projects/${id}`,
  MY_PROJECTS: "/projects/my",
  SUBMIT_PROJECT: "/projects/submit",
  APPROVE_PROJECT: (id) => `/projects/${id}/approve`,
  REJECT_PROJECT: (id) => `/projects/${id}/reject`,

  // Feedback
  FEEDBACK: "/feedback",
  FEEDBACK_BY_PROJECT: (projectId) => `/feedback/project/${projectId}`,

  // Analysis
  ANALYSES: "/analyses",
  ANALYSIS_BY_PROJECT: (projectId) => `/analyses/project/${projectId}`,

  // Notifications
  NOTIFICATIONS: "/notifications",
  MARK_NOTIFICATION_READ: (id) => `/notifications/${id}/read`,

  // Reports
  REPORTS: "/reports",
  REPORT_BY_TYPE: (type) => `/reports/${type}`,

  // Dashboard Stats
  DASHBOARD_STATS: "/dashboard/stats",
}
