"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useAuth } from "@/lib/hooks/use-auth"
import { api } from "@/lib/api"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { FileText, TrendingUp, Eye } from "lucide-react"

export default function ClientDashboard() {
  const { user, loading: authLoading } = useAuth()
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    if (user) {
      fetchProjects()
    }
  }, [user])

  async function fetchProjects() {
    try {
      const data = await api.getProjects()
      setProjects(Array.isArray(data) ? data : [])
    } catch (err) {
      setError("Failed to load projects. Make sure your .NET backend is running.")
      console.error("Failed to fetch projects:", err)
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

  const totalProjects = projects.length
  const avgProgress =
    totalProjects > 0 ? Math.round(projects.reduce((sum, p) => sum + (p.progress || 0), 0) / totalProjects) : 0

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Welcome, {user?.name}</h1>
          <p className="text-muted-foreground">Monitor the progress of your sponsored projects</p>
        </div>

        {error && (
          <Card className="border-destructive">
            <CardContent className="pt-6">
              <p className="text-destructive">{error}</p>
            </CardContent>
          </Card>
        )}

        {/* Stats */}
        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardContent className="flex items-center gap-4 p-6">
              <div className="p-3 rounded-full bg-primary/10 text-primary">
                <FileText className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Sponsored Projects</p>
                <p className="text-2xl font-bold">{totalProjects}</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-center gap-4 p-6">
              <div className="p-3 rounded-full bg-primary/10 text-green-600">
                <TrendingUp className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Average Progress</p>
                <p className="text-2xl font-bold">{avgProgress}%</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Projects */}
        <Card>
          <CardHeader>
            <CardTitle>Your Sponsored Projects</CardTitle>
            <CardDescription>Projects you are collaborating on</CardDescription>
          </CardHeader>
          <CardContent>
            {projects.length === 0 && !error ? (
              <p className="text-center text-muted-foreground py-8">No projects assigned to you yet.</p>
            ) : (
              <div className="space-y-4">
                {projects.map((project) => (
                  <div key={project.id} className="p-4 border rounded-lg space-y-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold">{project.title}</h3>
                        <p className="text-sm text-muted-foreground">
                          Student: {project.studentName || project.student?.name} | Supervisor:{" "}
                          {project.supervisorName || project.supervisor?.name}
                        </p>
                      </div>
                      <StatusBadge status={project.status} />
                    </div>

                    <p className="text-sm text-muted-foreground line-clamp-2">{project.description}</p>

                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-medium">Progress</span>
                        <span className="text-sm text-muted-foreground">{project.progress || 0}%</span>
                      </div>
                      <Progress value={project.progress || 0} />
                    </div>

                    <div className="flex justify-end">
                      <Link href={`/dashboard/client/projects/${project.id}`}>
                        <Button variant="outline" size="sm">
                          <Eye className="mr-2 h-4 w-4" />
                          View Details
                        </Button>
                      </Link>
                    </div>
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

function StatusBadge({ status }) {
  const normalizedStatus = status?.toLowerCase()
  const variants = {
    pending: { label: "Pending", className: "bg-yellow-100 text-yellow-800" },
    approved: { label: "Approved", className: "bg-green-100 text-green-800" },
    rejected: { label: "Rejected", className: "bg-red-100 text-red-800" },
    "in-progress": { label: "In Progress", className: "bg-blue-100 text-blue-800" },
    inprogress: { label: "In Progress", className: "bg-blue-100 text-blue-800" },
  }
  const variant = variants[normalizedStatus] || variants.pending
  return <Badge className={variant.className}>{variant.label}</Badge>
}         
