"use client"

import { useEffect, useState } from "react"
import { useAuth } from "@/lib/hooks/use-auth"
import { api } from "@/lib/api"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  Users, 
  FileText, 
  GraduationCap, 
  Building, 
  TrendingUp, 
  CheckCircle, 
  XCircle,
  Clock,
  AlertCircle,
  Eye,
  Settings,
  BarChart3,
  Calendar,
  UserCheck
} from "lucide-react"
import Link from "next/link"

export default function CoordinatorDashboard() {
  const { user, loading: authLoading } = useAuth()
  const [stats, setStats] = useState({
    totalUsers: 0,
    students: 0,
    supervisors: 0,
    clients: 0,
    coordinators: 0,
    totalProjects: 0,
    pendingProjects: 0,
    approvedProjects: 0,
    rejectedProjects: 0,
    inProgressProjects: 0,
    submittedProjects: 0,
    draftProjects: 0,
  })
  const [recentProjects, setRecentProjects] = useState([])
  const [pendingApprovals, setPendingApprovals] = useState([])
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
        coordinators: users.filter((u) => u.role === "Coordinator" || u.role === "coordinator").length,
        totalProjects: projects.length,
        pendingProjects: projects.filter((p) => p.status?.toLowerCase() === "pending").length,
        submittedProjects: projects.filter((p) => p.status?.toLowerCase() === "submitted").length,
        approvedProjects: projects.filter((p) => p.status?.toLowerCase() === "approved").length,
        rejectedProjects: projects.filter((p) => p.status?.toLowerCase() === "rejected").length,
        inProgressProjects: projects.filter((p) => p.status?.toLowerCase() === "in progress" || p.status?.toLowerCase() === "inprogress").length,
        draftProjects: projects.filter((p) => p.status?.toLowerCase() === "draft").length,
      })

      setRecentProjects(projects.slice(0, 5))
      setPendingApprovals(projects.filter((p) => p.status?.toLowerCase() === "submitted" || p.status?.toLowerCase() === "pending").slice(0, 5))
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
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Coordinator Dashboard</h1>
            <p className="text-muted-foreground">FYP Coordination & Management Overview</p>
          </div>
          <div className="flex gap-2">
            <Button asChild variant="outline">
              <Link href="/dashboard/coordinator/reports">
                <BarChart3 className="h-4 w-4 mr-2" />
                Reports
              </Link>
            </Button>
            <Button asChild>
              <Link href="/dashboard/coordinator/settings">
                <Settings className="h-4 w-4 mr-2" />
                Settings
              </Link>
            </Button>
          </div>
        </div>

        {error && (
          <Card className="border-destructive">
            <CardContent className="pt-6">
              <p className="text-destructive">{error}</p>
            </CardContent>
          </Card>
        )}

        {/* Quick Actions */}
        <div className="grid gap-4 md:grid-cols-4">
          <Link href="/dashboard/coordinator/projects">
            <Card className="hover:bg-accent cursor-pointer transition-colors">
              <CardContent className="flex items-center gap-4 p-6">
                <div className="p-3 rounded-full bg-blue-100 text-blue-600">
                  <FileText className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Manage</p>
                  <p className="text-lg font-bold">Projects</p>
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link href="/dashboard/coordinator/users">
            <Card className="hover:bg-accent cursor-pointer transition-colors">
              <CardContent className="flex items-center gap-4 p-6">
                <div className="p-3 rounded-full bg-green-100 text-green-600">
                  <Users className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Manage</p>
                  <p className="text-lg font-bold">Users</p>
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link href="/dashboard/coordinator/approvals">
            <Card className="hover:bg-accent cursor-pointer transition-colors">
              <CardContent className="flex items-center gap-4 p-6">
                <div className="p-3 rounded-full bg-yellow-100 text-yellow-600">
                  <UserCheck className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Pending</p>
                  <p className="text-lg font-bold">Approvals</p>
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link href="/dashboard/coordinator/schedule">
            <Card className="hover:bg-accent cursor-pointer transition-colors">
              <CardContent className="flex items-center gap-4 p-6">
                <div className="p-3 rounded-full bg-purple-100 text-purple-600">
                  <Calendar className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">View</p>
                  <p className="text-lg font-bold">Schedule</p>
                </div>
              </CardContent>
            </Card>
          </Link>
        </div>

        {/* User Statistics */}
        <div>
          <h2 className="text-xl font-semibold mb-4">User Statistics</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
            <StatCard icon={Users} label="Total Users" value={stats.totalUsers} />
            <StatCard icon={GraduationCap} label="Students" value={stats.students} color="text-blue-600" />
            <StatCard icon={Users} label="Supervisors" value={stats.supervisors} color="text-green-600" />
            <StatCard icon={Building} label="Clients" value={stats.clients} color="text-orange-600" />
            <StatCard icon={UserCheck} label="Coordinators" value={stats.coordinators} color="text-purple-600" />
          </div>
        </div>

        {/* Project Statistics */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Project Statistics</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <StatCard icon={FileText} label="Total Projects" value={stats.totalProjects} />
            <StatCard icon={Clock} label="Pending/Submitted" value={stats.pendingProjects + stats.submittedProjects} color="text-yellow-600" />
            <StatCard icon={CheckCircle} label="Approved" value={stats.approvedProjects} color="text-green-600" />
            <StatCard icon={TrendingUp} label="In Progress" value={stats.inProgressProjects} color="text-blue-600" />
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Pending Approvals */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-yellow-600" />
                Pending Approvals
              </CardTitle>
              <CardDescription>Projects awaiting coordinator review</CardDescription>
            </CardHeader>
            <CardContent>
              {pendingApprovals.length === 0 ? (
                <p className="text-center text-muted-foreground py-8">No pending approvals</p>
              ) : (
                <div className="space-y-3">
                  {pendingApprovals.map((project) => (
                    <div key={project.id} className="flex items-center justify-between p-3 border rounded-lg hover:bg-accent transition-colors">
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold truncate text-sm">{project.title}</h3>
                        <p className="text-xs text-muted-foreground">
                          Student: {project.studentName || project.student?.name || `ID: ${project.studentId}`}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <StatusBadge status={project.status} />
                        <Button asChild size="sm" variant="ghost">
                          <Link href={`/dashboard/coordinator/projects/${project.id}`}>
                            <Eye className="h-4 w-4" />
                          </Link>
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
              {pendingApprovals.length > 0 && (
                <div className="mt-4">
                  <Button asChild variant="outline" className="w-full">
                    <Link href="/dashboard/coordinator/approvals">View All Approvals</Link>
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Recent Projects */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Project Activity</CardTitle>
              <CardDescription>Latest FYP submissions and updates</CardDescription>
            </CardHeader>
            <CardContent>
              {recentProjects.length === 0 ? (
                <p className="text-center text-muted-foreground py-8">No projects yet</p>
              ) : (
                <div className="space-y-3">
                  {recentProjects.map((project) => (
                    <div key={project.id} className="flex items-center justify-between p-3 border rounded-lg hover:bg-accent transition-colors">
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold truncate text-sm">{project.title}</h3>
                        <p className="text-xs text-muted-foreground">
                          Supervisor: {project.supervisorName || project.supervisor?.name || 'Unassigned'}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <StatusBadge status={project.status} />
                        <Button asChild size="sm" variant="ghost">
                          <Link href={`/dashboard/coordinator/projects/${project.id}`}>
                            <Eye className="h-4 w-4" />
                          </Link>
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
              {recentProjects.length > 0 && (
                <div className="mt-4">
                  <Button asChild variant="outline" className="w-full">
                    <Link href="/dashboard/coordinator/projects">View All Projects</Link>
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Project Status Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle>Project Status Breakdown</CardTitle>
            <CardDescription>Distribution of projects by status</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-6">
              <StatusStatCard label="Draft" value={stats.draftProjects} color="bg-gray-100 text-gray-800" />
              <StatusStatCard label="Submitted" value={stats.submittedProjects} color="bg-yellow-100 text-yellow-800" />
              <StatusStatCard label="Pending" value={stats.pendingProjects} color="bg-orange-100 text-orange-800" />
              <StatusStatCard label="In Progress" value={stats.inProgressProjects} color="bg-blue-100 text-blue-800" />
              <StatusStatCard label="Approved" value={stats.approvedProjects} color="bg-green-100 text-green-800" />
              <StatusStatCard label="Rejected" value={stats.rejectedProjects} color="bg-red-100 text-red-800" />
            </div>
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

function StatusStatCard({ label, value, color }) {
  return (
    <div className={`p-4 rounded-lg ${color}`}>
      <p className="text-xs font-medium mb-1">{label}</p>
      <p className="text-2xl font-bold">{value}</p>
    </div>
  )
}

function StatusBadge({ status }) {
  const normalizedStatus = status?.toLowerCase()
  const variants = {
    draft: "bg-gray-100 text-gray-800",
    pending: "bg-yellow-100 text-yellow-800",
    submitted: "bg-orange-100 text-orange-800",
    approved: "bg-green-100 text-green-800",
    rejected: "bg-red-100 text-red-800",
    "in progress": "bg-blue-100 text-blue-800",
    inprogress: "bg-blue-100 text-blue-800",
  }
  return (
    <Badge variant="secondary" className={variants[normalizedStatus] || variants.pending}>
      {status}
    </Badge>
  )
}
