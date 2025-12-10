"use client"

import { useEffect, useState } from "react"
import { useAuth } from "@/lib/hooks/use-auth"
import { api } from "@/lib/api"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"

export default function SupervisorStudentsPage() {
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
      setError("Failed to load data. Make sure your .NET backend is running.")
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

  // Get unique students from projects
  const studentsMap = new Map()
  projects.forEach((project) => {
    const studentId = project.studentId || project.student?.id
    const studentName = project.studentName || project.student?.name
    if (studentId && !studentsMap.has(studentId)) {
      studentsMap.set(studentId, {
        id: studentId,
        name: studentName,
        email: project.studentEmail || project.student?.email || "",
        studentId: project.student?.studentId || studentId,
        department: project.student?.department || "",
        projects: projects.filter((p) => (p.studentId || p.student?.id) === studentId),
      })
    }
  })
  const students = Array.from(studentsMap.values())

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">My Students</h1>
          <p className="text-muted-foreground">Students under your supervision</p>
        </div>

        {error && (
          <Card className="border-destructive">
            <CardContent className="pt-6">
              <p className="text-destructive">{error}</p>
            </CardContent>
          </Card>
        )}

        {students.length === 0 && !error ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <p className="text-muted-foreground">No students assigned yet.</p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {students.map((student) => (
              <Card key={student.id}>
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <Avatar className="h-12 w-12">
                      <AvatarFallback>
                        {student.name
                          ?.split(" ")
                          .map((n) => n[0])
                          .join("") || "S"}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <CardTitle className="text-lg">{student.name}</CardTitle>
                      <CardDescription>
                        {student.studentId} {student.department ? `| ${student.department}` : ""}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  {student.email && <p className="text-sm text-muted-foreground mb-4">{student.email}</p>}
                  <div>
                    <p className="text-sm font-medium mb-2">Projects ({student.projects.length})</p>
                    <div className="space-y-2">
                      {student.projects.map((project) => (
                        <div key={project.id} className="flex items-center justify-between text-sm">
                          <span className="truncate flex-1 mr-2">{project.title}</span>
                          <StatusBadge status={project.status} />
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}

function StatusBadge({ status }) {
  const normalizedStatus = status?.toLowerCase()
  const variants = {
    pending: { label: "Pending", className: "bg-yellow-100 text-yellow-800 text-xs" },
    approved: { label: "Approved", className: "bg-green-100 text-green-800 text-xs" },
    rejected: { label: "Rejected", className: "bg-red-100 text-red-800 text-xs" },
    "in-progress": { label: "In Progress", className: "bg-blue-100 text-blue-800 text-xs" },
    inprogress: { label: "In Progress", className: "bg-blue-100 text-blue-800 text-xs" },
  }
  const variant = variants[normalizedStatus] || variants.pending
  return <Badge className={variant.className}>{variant.label}</Badge>
}
