"use client"

import { createContext, useContext, useState, useEffect } from "react"
import apiClient from "@/lib/api-client"
import { API_ENDPOINTS } from "@/lib/api-config"

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    checkAuth()
  }, [])

  const checkAuth = async () => {
    const token = apiClient.getToken()
    if (token) {
      try {
        // Try to get user info from stored data or refresh
        const storedUser = localStorage.getItem("user")
        if (storedUser) {
          setUser(JSON.parse(storedUser))
        }
      } catch (error) {
        console.error("Auth check failed:", error)
        logout()
      }
    }
    setLoading(false)
  }

  const login = async (email, password) => {
    try {
      const response = await apiClient.post(API_ENDPOINTS.LOGIN, { email, password })
      const { token, user: userData } = response

      apiClient.setToken(token)
      localStorage.setItem("user", JSON.stringify(userData))
      setUser(userData)

      return { success: true, user: userData }
    } catch (error) {
      return { success: false, error: error.message }
    }
  }

  const register = async (userData) => {
    try {
      const response = await apiClient.post(API_ENDPOINTS.REGISTER, userData)
      return { success: true, data: response }
    } catch (error) {
      return { success: false, error: error.message }
    }
  }

  const logout = () => {
    apiClient.removeToken()
    localStorage.removeItem("user")
    setUser(null)
  }

  const isAuthenticated = () => {
    return !!user && !!apiClient.getToken()
  }

  const hasRole = (role) => {
    return user?.role === role
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout,
        isAuthenticated,
        hasRole,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
