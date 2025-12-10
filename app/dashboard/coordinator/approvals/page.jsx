"use client"

import { useEffect, useState } from "react"
import { useAuth } from "@/lib/hooks/use-auth"
import { api } from "@/lib/api"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, XCircle, Eye, AlertCircle, FileText } from "lucide-react"
import Link from "next/link"

export default function CoordinatorApprovalsPage() {
  const { user } = useAuth()
  const [pendingProjects, setPendingProjects] = useState([])
  const [submittedProjects, setSubmittedProjects] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchPendingApprovals()
  }, [])

  async function fetchPendingApprovals() {
    try {
      const projectsData = await api.getProjects()
      const projects = Array.isArray(projectsData) ? projectsData : []

      setPendingProjects(
        projects.filter((p) => p.status?.toLowerCase() === "pending")
      )
      setSubmittedProjects(
        projects.filter((p) => p.status?.toLowerCase() === "submitted")
      )
    } catch (err) {
      console.error("Failed to fetch projects:", err)
    } finally {
      setLoading(false)
    }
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

  const totalPending = pendingProjects.length + submittedProjects.length

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Pending Approvals</h1>
          <p className="text-muted-foreground">Review and approve FYP projects</p>
        </div>

        {/* Statistics */}
        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardContent className="flex items-center gap-4 p-6">
              <div className="p-3 rounded-full bg-yellow-100 text-yellow-600">
                <AlertCircle className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Pending</p>
                <p className="text-2xl font-bold">{totalPending}</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-center gap-4 p-6">
              <div className="p-3 rounded-full bg-orange-100 text-orange-600">
                <FileText className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Submitted</p>
                <p className="text-2xl font-bold">{submittedProjects.length}</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-center gap-4 p-6">
              <div className="p-3 rounded-full bg-yellow-100 text-yellow-600">
                <AlertCircle className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Pending Review</p>
                <p className="text-2xl font-bold">{pendingProjects.length}</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {totalPending === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <CheckCircle className="h-12 w-12 mx-auto text-green-600 mb-4" />
              <p className="text-lg font-medium">All caught up!</p>
              <p className="text-sm text-muted-foreground">No pending approvals at the moment</p>
            </CardContent>
          </Card>
        ) : (
          <>
            {/* Submitted Projects */}
            {submittedProjects.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="h-5 w-5 text-orange-600" />
                    Newly Submitted Projects
                    <Badge variant="secondary" className="ml-2 bg-orange-100 text-orange-800">
                      {submittedProjects.length}
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {submittedProjects.map((project) => (
                      <div
                        key={project.id}
                        className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent transition-colors"
                      >
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold truncate">{project.title}</h3>
                          <p className="text-sm text-muted-foreground">
                            Student: {project.studentName || `ID: ${project.studentId}`}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            Supervisor: {project.supervisorName || "Unassigned"}
                          </p>
                          <p className="text-xs text-muted-foreground mt-1">
                            Submitted: {new Date(project.createdAt).toLocaleString()}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 ml-4">
                          <StatusBadge status={project.status} />
                          <Button asChild size="sm">
                            <Link href={`/dashboard/coordinator/projects/${project.id}`}>
                              <Eye className="h-4 w-4 mr-2" />
                              Review
                            </Link>
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Pending Projects */}
            {pendingProjects.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertCircle className="h-5 w-5 text-yellow-600" />
                    Pending Review
                    <Badge variant="secondary" className="ml-2 bg-yellow-100 text-yellow-800">
                      {pendingProjects.length}
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {pendingProjects.map((project) => (
                      <div
                        key={project.id}
                        className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent transition-colors"
                      >
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold truncate">{project.title}</h3>
                          <p className="text-sm text-muted-foreground">
                            Student: {project.studentName || `ID: ${project.studentId}`}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            Supervisor: {project.supervisorName || "Unassigned"}
                          </p>
                          <p className="text-xs text-muted-foreground mt-1">
                            Created: {new Date(project.createdAt).toLocaleString()}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 ml-4">
                          <StatusBadge status={project.status} />
                          <Button asChild size="sm">
                            <Link href={`/dashboard/coordinator/projects/${project.id}`}>
                              <Eye className="h-4 w-4 mr-2" />
                              Review
                            </Link>
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </>
        )}
      </div>
    </DashboardLayout>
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
  }
  return (
    <Badge variant="secondary" className={variants[normalizedStatus] || variants.pending}>
      {status}
    </Badge>
  )
}
