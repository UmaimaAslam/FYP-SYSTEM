// API helper for connecting to your .NET backend
// Update API_BASE_URL to point to your ASP.NET Core Web API

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api"

function getToken() {
  if (typeof window !== "undefined") {
    return localStorage.getItem("token")
  }
  return null
}

export async function apiRequest(endpoint, options = {}) {
  const token = getToken()

  const config = {
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
    ...options,
  }

  if (config.body && typeof config.body === "object") {
    config.body = JSON.stringify(config.body)
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, config)

  if (response.status === 401) {
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    window.location.href = "/login"
    throw new Error("Unauthorized")
  }

  if (!response.ok) {
    const error = await response.json().catch(() => ({}))
    throw new Error(error.message || `Request failed: ${response.status}`)
  }

  if (response.status === 204) return null

  return response.json()
}

// API endpoints matching typical .NET Web API conventions
export const api = {
  // Auth
  login: (data) => apiRequest("/auth/login", { method: "POST", body: data }),
  register: (data) => apiRequest("/auth/register", { method: "POST", body: data }),

  // Users
  getUsers: () => apiRequest("/users"),
  getUserById: (id) => apiRequest(`/users/${id}`),
  createUser: (data) => apiRequest("/users", { method: "POST", body: data }),
  updateUser: (id, data) => apiRequest(`/users/${id}`, { method: "PUT", body: data }),
  deleteUser: (id) => apiRequest(`/users/${id}`, { method: "DELETE" }),

  // Projects
  getProjects: (status) => apiRequest(`/projects${status ? `?status=${status}` : ""}`),
  getProjectById: (id) => apiRequest(`/projects/${id}`),
  createProject: (data) => apiRequest("/projects", { method: "POST", body: data }),
  updateProject: (id, data) => apiRequest(`/projects/${id}`, { method: "PUT", body: data }),
  deleteProject: (id) => apiRequest(`/projects/${id}`, { method: "DELETE" }),
  approveProject: (id) => apiRequest(`/projects/${id}/approve`, { method: "POST" }),
  rejectProject: (id, reason) => apiRequest(`/projects/${id}/reject`, { method: "POST", body: reason }),
  
  // Supervisors and Clients
  getSupervisors: () => apiRequest("/users/supervisors"),
  getClients: () => apiRequest("/users/clients"),

  // Feedback
  getFeedback: (projectId) => apiRequest(`/feedback?projectId=${projectId}`),
  createFeedback: (data) => apiRequest("/feedback", { method: "POST", body: data }),

  // Notifications
  getNotifications: () => apiRequest("/notifications"),
  markNotificationRead: (id) => apiRequest(`/notifications/${id}/read`, { method: "POST" }),

  // Analyses
  getAnalyses: (projectId) => apiRequest(`/analyses?projectId=${projectId}`),
  createAnalysis: (data) => apiRequest("/analyses", { method: "POST", body: data }),
  updateAnalysis: (id, data) => apiRequest(`/analyses/${id}`, { method: "PUT", body: data }),

  // Reports
  getDashboardStats: () => apiRequest("/reports/dashboard"),
  getProjectReport: (id) => apiRequest(`/reports/project/${id}`),
}
