"use client"

import { useEffect, useState } from "react"
import { useAuth } from "@/lib/hooks/use-auth"
import { api } from "@/lib/api"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function AdminReportsPage() {
  const { user, loading: authLoading } = useAuth()
  const [stats, setStats] = useState({
    totalUsers: 0,
    students: 0,
    supervisors: 0,
    clients: 0,
    totalProjects: 0,
    pendingProjects: 0,
    approvedProjects: 0,
    rejectedProjects: 0,
    avgProgress: 0,
  })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    if (user) {
      fetchData()
    }
  }, [user])

  async function fetchData() {
    try {
      const [usersData, projectsData] = await Promise.all([
        api.getUsers().catch(() => []),
        api.getProjects().catch(() => []),
      ])

      const users = Array.isArray(usersData) ? usersData : usersData.users || []
      const projects = Array.isArray(projectsData) ? projectsData : []

      const avgProgress =
        projects.length > 0 ? Math.round(projects.reduce((sum, p) => sum + (p.progress || 0), 0) / projects.length) : 0

      setStats({
        totalUsers: users.length,
        students: users.filter((u) => u.role?.toLowerCase() === "student").length,
        supervisors: users.filter((u) => u.role?.toLowerCase() === "supervisor").length,
        clients: users.filter((u) => u.role?.toLowerCase() === "client").length,
        totalProjects: projects.length,
        pendingProjects: projects.filter((p) => p.status?.toLowerCase() === "pending").length,
        approvedProjects: projects.filter((p) => p.status?.toLowerCase() === "approved").length,
        rejectedProjects: projects.filter((p) => p.status?.toLowerCase() === "rejected").length,
        avgProgress,
      })
    } catch (err) {
      setError("Failed to load data. Make sure your .NET backend is running.")
      console.error("Failed to fetch data:", err)
    } finally {
      setLoading(false)
    }
  }

  if (authLoading || loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Reports & Analytics</h1>
          <p className="text-muted-foreground">System-wide statistics and reports</p>
        </div>

        {error && (
          <Card className="border-destructive">
            <CardContent className="pt-6">
              <p className="text-destructive">{error}</p>
            </CardContent>
          </Card>
        )}

        {/* User Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>User Distribution</CardTitle>
            <CardDescription>Breakdown of users by role</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-4">
              <StatBox label="Total Users" value={stats.totalUsers} />
              <StatBox
                label="Students"
                value={stats.students}
                percentage={stats.totalUsers > 0 ? (stats.students / stats.totalUsers) * 100 : 0}
              />
              <StatBox
                label="Supervisors"
                value={stats.supervisors}
                percentage={stats.totalUsers > 0 ? (stats.supervisors / stats.totalUsers) * 100 : 0}
              />
              <StatBox
                label="Clients"
                value={stats.clients}
                percentage={stats.totalUsers > 0 ? (stats.clients / stats.totalUsers) * 100 : 0}
              />
            </div>
          </CardContent>
        </Card>

        {/* Project Statistics */}
        <Card>
          <CardHeader>
            <CardTitle>Project Statistics</CardTitle>
            <CardDescription>Overview of all FYP projects</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-5">
              <StatBox label="Total Projects" value={stats.totalProjects} />
              <StatBox
                label="Pending"
                value={stats.pendingProjects}
                percentage={stats.totalProjects > 0 ? (stats.pendingProjects / stats.totalProjects) * 100 : 0}
                color="text-yellow-600"
              />
              <StatBox
                label="Approved"
                value={stats.approvedProjects}
                percentage={stats.totalProjects > 0 ? (stats.approvedProjects / stats.totalProjects) * 100 : 0}
                color="text-green-600"
              />
              <StatBox
                label="Rejected"
                value={stats.rejectedProjects}
                percentage={stats.totalProjects > 0 ? (stats.rejectedProjects / stats.totalProjects) * 100 : 0}
                color="text-red-600"
              />
              <StatBox label="Avg Progress" value={`${stats.avgProgress}%`} />
            </div>
          </CardContent>
        </Card>

        {/* Summary */}
        <Card>
          <CardHeader>
            <CardTitle>Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="p-4 border rounded-lg">
                <h3 className="font-semibold mb-2">Approval Rate</h3>
                <p className="text-3xl font-bold text-green-600">
                  {stats.totalProjects > 0 ? Math.round((stats.approvedProjects / stats.totalProjects) * 100) : 0}%
                </p>
                <p className="text-sm text-muted-foreground">
                  {stats.approvedProjects} of {stats.totalProjects} projects approved
                </p>
              </div>
              <div className="p-4 border rounded-lg">
                <h3 className="font-semibold mb-2">Student to Supervisor Ratio</h3>
                <p className="text-3xl font-bold">
                  {stats.supervisors > 0 ? (stats.students / stats.supervisors).toFixed(1) : 0}:1
                </p>
                <p className="text-sm text-muted-foreground">Average students per supervisor</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}

function StatBox({ label, value, percentage, color = "text-primary" }) {
  return (
    <div className="p-4 border rounded-lg text-center">
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className={`text-2xl font-bold ${color}`}>{value}</p>
      {percentage !== undefined && !isNaN(percentage) && (
        <p className="text-xs text-muted-foreground">{percentage.toFixed(1)}%</p>
      )}
    </div>
  )
}
