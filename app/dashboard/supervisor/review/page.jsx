"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useAuth } from "@/lib/hooks/use-auth"
import { api } from "@/lib/api"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Eye } from "lucide-react"

export default function SupervisorReviewPage() {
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
      const allProjects = Array.isArray(data) ? data : []
      // Sort pending projects first
      const sortedProjects = allProjects.sort((a, b) => {
        const aIsPending = a.status?.toLowerCase() === "pending"
        const bIsPending = b.status?.toLowerCase() === "pending"
        if (aIsPending && !bIsPending) return -1
        if (!aIsPending && bIsPending) return 1
        return 0
      })
      setProjects(sortedProjects)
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

  const pendingProjects = projects.filter((p) => p.status?.toLowerCase() === "pending")
  const reviewedProjects = projects.filter((p) => p.status?.toLowerCase() !== "pending")

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Review Projects</h1>
          <p className="text-muted-foreground">Review and provide feedback on student submissions</p>
        </div>

        {error && (
          <Card className="border-destructive">
            <CardContent className="pt-6">
              <p className="text-destructive">{error}</p>
            </CardContent>
          </Card>
        )}

        {/* Pending Reviews */}
        <Card>
          <CardHeader>
            <CardTitle>Pending Reviews ({pendingProjects.length})</CardTitle>
            <CardDescription>Projects awaiting your review</CardDescription>
          </CardHeader>
          <CardContent>
            {pendingProjects.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">No pending reviews</p>
            ) : (
              <div className="space-y-4">
                {pendingProjects.map((project) => (
                  <div key={project.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold truncate">{project.title}</h3>
                      <p className="text-sm text-muted-foreground">
                        Student: {project.studentName || project.student?.name} | Submitted:{" "}
                        {new Date(project.submittedAt || project.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className="bg-yellow-100 text-yellow-800">Pending</Badge>
                      <Link href={`/dashboard/supervisor/review/${project.id}`}>
                        <Button size="sm">
                          <Eye className="mr-2 h-4 w-4" />
                          Review
                        </Button>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Already Reviewed */}
        <Card>
          <CardHeader>
            <CardTitle>Reviewed Projects ({reviewedProjects.length})</CardTitle>
            <CardDescription>Projects you have already reviewed</CardDescription>
          </CardHeader>
          <CardContent>
            {reviewedProjects.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">No reviewed projects</p>
            ) : (
              <div className="space-y-4">
                {reviewedProjects.map((project) => (
                  <div key={project.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold truncate">{project.title}</h3>
                      <p className="text-sm text-muted-foreground">
                        Student: {project.studentName || project.student?.name}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <StatusBadge status={project.status} />
                      <Link href={`/dashboard/supervisor/review/${project.id}`}>
                        <Button variant="outline" size="sm">
                          <Eye className="mr-2 h-4 w-4" />
                          View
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
