"use client"

import { useEffect, useState } from "react"
import { api } from "@/lib/api"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { BarChart3, Download, TrendingUp, Users, FileText, CheckCircle, XCircle, Clock } from "lucide-react"

export default function CoordinatorReportsPage() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalProjects: 0,
    approvedProjects: 0,
    rejectedProjects: 0,
    pendingProjects: 0,
    inProgressProjects: 0,
    students: 0,
    supervisors: 0,
    clients: 0,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchData()
  }, [])

  async function fetchData() {
    try {
      const [usersData, projectsData] = await Promise.all([
        api.getUsers(),
        api.getProjects(),
      ])

      const users = Array.isArray(usersData) ? usersData : usersData.users || []
      const projects = Array.isArray(projectsData) ? projectsData : []

      setStats({
        totalUsers: users.length,
        students: users.filter((u) => u.role?.toLowerCase() === "student").length,
        supervisors: users.filter((u) => u.role?.toLowerCase() === "supervisor").length,
        clients: users.filter((u) => u.role?.toLowerCase() === "client").length,
        totalProjects: projects.length,
        approvedProjects: projects.filter((p) => p.status?.toLowerCase() === "approved").length,
        rejectedProjects: projects.filter((p) => p.status?.toLowerCase() === "rejected").length,
        pendingProjects: projects.filter((p) => p.status?.toLowerCase() === "pending" || p.status?.toLowerCase() === "submitted").length,
        inProgressProjects: projects.filter((p) => p.status?.toLowerCase() === "in progress" || p.status?.toLowerCase() === "inprogress").length,
      })
    } catch (err) {
      console.error("Failed to fetch data:", err)
    } finally {
      setLoading(false)
    }
  }

  function generateReport() {
    const reportContent = `
FYP Management System Report
Generated: ${new Date().toLocaleString()}

====================================
USER STATISTICS
====================================
Total Users: ${stats.totalUsers}
Students: ${stats.students}
Supervisors: ${stats.supervisors}
Clients: ${stats.clients}

====================================
PROJECT STATISTICS
====================================
Total Projects: ${stats.totalProjects}
Approved: ${stats.approvedProjects} (${((stats.approvedProjects / stats.totalProjects) * 100).toFixed(1)}%)
In Progress: ${stats.inProgressProjects} (${((stats.inProgressProjects / stats.totalProjects) * 100).toFixed(1)}%)
Pending Review: ${stats.pendingProjects} (${((stats.pendingProjects / stats.totalProjects) * 100).toFixed(1)}%)
Rejected: ${stats.rejectedProjects} (${((stats.rejectedProjects / stats.totalProjects) * 100).toFixed(1)}%)

====================================
PERFORMANCE METRICS
====================================
Approval Rate: ${((stats.approvedProjects / stats.totalProjects) * 100).toFixed(1)}%
Projects per Supervisor: ${(stats.totalProjects / stats.supervisors).toFixed(1)}
Projects per Student: ${(stats.totalProjects / stats.students).toFixed(1)}
    `.trim()

    const blob = new Blob([reportContent], { type: "text/plain" })
    const url = window.URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = `fyp_report_${new Date().toISOString().split("T")[0]}.txt`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    window.URL.revokeObjectURL(url)
  }

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
        </div>
      </DashboardLayout>
    )
  }

  const approvalRate = stats.totalProjects > 0 ? (stats.approvedProjects / stats.totalProjects) * 100 : 0
  const projectsPerSupervisor = stats.supervisors > 0 ? stats.totalProjects / stats.supervisors : 0

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Reports & Analytics</h1>
            <p className="text-muted-foreground">System-wide statistics and insights</p>
          </div>
          <Button onClick={generateReport}>
            <Download className="h-4 w-4 mr-2" />
            Download Report
          </Button>
        </div>

        {/* Overview Cards */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardContent className="flex items-center gap-4 p-6">
              <div className="p-3 rounded-full bg-blue-100 text-blue-600">
                <Users className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Users</p>
                <p className="text-2xl font-bold">{stats.totalUsers}</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-center gap-4 p-6">
              <div className="p-3 rounded-full bg-green-100 text-green-600">
                <FileText className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Projects</p>
                <p className="text-2xl font-bold">{stats.totalProjects}</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-center gap-4 p-6">
              <div className="p-3 rounded-full bg-purple-100 text-purple-600">
                <TrendingUp className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Approval Rate</p>
                <p className="text-2xl font-bold">{approvalRate.toFixed(1)}%</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-center gap-4 p-6">
              <div className="p-3 rounded-full bg-orange-100 text-orange-600">
                <BarChart3 className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Projects/Supervisor</p>
                <p className="text-2xl font-bold">{projectsPerSupervisor.toFixed(1)}</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Project Status Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Project Status Distribution</CardTitle>
            <CardDescription>Breakdown of all projects by current status</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <StatusBar
                icon={CheckCircle}
                label="Approved"
                count={stats.approvedProjects}
                total={stats.totalProjects}
                color="bg-green-600"
              />
              <StatusBar
                icon={Clock}
                label="In Progress"
                count={stats.inProgressProjects}
                total={stats.totalProjects}
                color="bg-blue-600"
              />
              <StatusBar
                icon={FileText}
                label="Pending Review"
                count={stats.pendingProjects}
                total={stats.totalProjects}
                color="bg-yellow-600"
              />
              <StatusBar
                icon={XCircle}
                label="Rejected"
                count={stats.rejectedProjects}
                total={stats.totalProjects}
                color="bg-red-600"
              />
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-6 md:grid-cols-2">
          {/* User Distribution */}
          <Card>
            <CardHeader>
              <CardTitle>User Distribution</CardTitle>
              <CardDescription>Breakdown of users by role</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <UserRoleBar label="Students" count={stats.students} total={stats.totalUsers} color="bg-blue-600" />
                <UserRoleBar label="Supervisors" count={stats.supervisors} total={stats.totalUsers} color="bg-green-600" />
                <UserRoleBar label="Clients" count={stats.clients} total={stats.totalUsers} color="bg-orange-600" />
              </div>
            </CardContent>
          </Card>

          {/* Performance Metrics */}
          <Card>
            <CardHeader>
              <CardTitle>Performance Metrics</CardTitle>
              <CardDescription>Key performance indicators</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <MetricItem
                  label="Approval Rate"
                  value={`${approvalRate.toFixed(1)}%`}
                  description={`${stats.approvedProjects} of ${stats.totalProjects} projects approved`}
                />
                <MetricItem
                  label="Projects per Supervisor"
                  value={projectsPerSupervisor.toFixed(1)}
                  description={`${stats.totalProjects} projects / ${stats.supervisors} supervisors`}
                />
                <MetricItem
                  label="Active Projects"
                  value={stats.inProgressProjects}
                  description="Currently in progress"
                />
                <MetricItem
                  label="Pending Reviews"
                  value={stats.pendingProjects}
                  description="Awaiting coordinator action"
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}

function StatusBar({ icon: Icon, label, count, total, color }) {
  const percentage = total > 0 ? (count / total) * 100 : 0
  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <Icon className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm font-medium">{label}</span>
        </div>
        <span className="text-sm text-muted-foreground">
          {count} ({percentage.toFixed(1)}%)
        </span>
      </div>
      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
        <div className={`h-full ${color}`} style={{ width: `${percentage}%` }} />
      </div>
    </div>
  )
}

function UserRoleBar({ label, count, total, color }) {
  const percentage = total > 0 ? (count / total) * 100 : 0
  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium">{label}</span>
        <span className="text-sm text-muted-foreground">
          {count} ({percentage.toFixed(1)}%)
        </span>
      </div>
      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
        <div className={`h-full ${color}`} style={{ width: `${percentage}%` }} />
      </div>
    </div>
  )
}

function MetricItem({ label, value, description }) {
  return (
    <div className="border-l-4 border-primary pl-4">
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="text-2xl font-bold">{value}</p>
      <p className="text-xs text-muted-foreground">{description}</p>
    </div>
  )
}
