"use client"

import { useEffect, useState } from "react"
import { useAuth } from "@/lib/hooks/use-auth"
import { api } from "@/lib/api"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, FileText, GraduationCap, Building, TrendingUp } from "lucide-react"

export default function AdminDashboard() {
  const { user, loading: authLoading } = useAuth()
  const [stats, setStats] = useState({
    totalUsers: 0,
    students: 0,
    supervisors: 0,
    clients: 0,
    totalProjects: 0,
    pendingProjects: 0,
    approvedProjects: 0,
  })
  const [recentProjects, setRecentProjects] = useState([])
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

      setStats({
        totalUsers: users.length,
        students: users.filter((u) => u.role === "Student" || u.role === "student").length,
        supervisors: users.filter((u) => u.role === "Supervisor" || u.role === "supervisor").length,
        clients: users.filter((u) => u.role === "Client" || u.role === "client").length,
        totalProjects: projects.length,
        pendingProjects: projects.filter((p) => p.status?.toLowerCase() === "pending").length,
        approvedProjects: projects.filter((p) => p.status?.toLowerCase() === "approved").length,
      })

      setRecentProjects(projects.slice(0, 5))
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
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <p className="text-muted-foreground">Overview of the FYP Management System</p>
        </div>

        {error && (
          <Card className="border-destructive">
            <CardContent className="pt-6">
              <p className="text-destructive">{error}</p>
            </CardContent>
          </Card>
        )}

        {/* User Stats */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <StatCard icon={Users} label="Total Users" value={stats.totalUsers} />
          <StatCard icon={GraduationCap} label="Students" value={stats.students} color="text-blue-600" />
          <StatCard icon={Users} label="Supervisors" value={stats.supervisors} color="text-green-600" />
          <StatCard icon={Building} label="Clients" value={stats.clients} color="text-orange-600" />
        </div>

        {/* Project Stats */}
        <div className="grid gap-4 md:grid-cols-3">
          <StatCard icon={FileText} label="Total Projects" value={stats.totalProjects} />
          <StatCard icon={TrendingUp} label="Pending Review" value={stats.pendingProjects} color="text-yellow-600" />
          <StatCard icon={TrendingUp} label="Approved" value={stats.approvedProjects} color="text-green-600" />
        </div>

        {/* Recent Projects */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Projects</CardTitle>
            <CardDescription>Latest FYP submissions</CardDescription>
          </CardHeader>
          <CardContent>
            {recentProjects.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">No projects yet</p>
            ) : (
              <div className="space-y-4">
                {recentProjects.map((project) => (
                  <div key={project.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold truncate">{project.title}</h3>
                      <p className="text-sm text-muted-foreground">
                        Student: {project.studentName || project.student?.name} | Supervisor:{" "}
                        {project.supervisorName || project.supervisor?.name}
                      </p>
                    </div>
                    <StatusBadge status={project.status} />
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}

function StatCard({ icon: Icon, label, value, color = "text-primary" }) {
  return (
    <Card>
      <CardContent className="flex items-center gap-4 p-6">
        <div className={`p-3 rounded-full bg-primary/10 ${color}`}>
          <Icon className="h-6 w-6" />
        </div>
        <div>
          <p className="text-sm text-muted-foreground">{label}</p>
          <p className="text-2xl font-bold">{value}</p>
        </div>
      </CardContent>
    </Card>
  )
}

function StatusBadge({ status }) {
  const normalizedStatus = status?.toLowerCase()
  const variants = {
    pending: "bg-yellow-100 text-yellow-800",
    approved: "bg-green-100 text-green-800",
    rejected: "bg-red-100 text-red-800",
    "in-progress": "bg-blue-100 text-blue-800",
    inprogress: "bg-blue-100 text-blue-800",
  }
  return (
    <span className={`px-2 py-1 rounded text-xs font-medium ${variants[normalizedStatus] || variants.pending}`}>
      {status}
    </span>
  )
}
