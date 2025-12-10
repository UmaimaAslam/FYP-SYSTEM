"use client"

import { useEffect, useState } from "react"
import { api } from "@/lib/api"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, FileText, Users, AlertCircle } from "lucide-react"

export default function CoordinatorSchedulePage() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchProjects()
  }, [])

  async function fetchProjects() {
    try {
      const projectsData = await api.getProjects()
      const projectsList = Array.isArray(projectsData) ? projectsData : []
      setProjects(projectsList)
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

  const inProgressProjects = projects.filter((p) => p.status?.toLowerCase() === "in progress" || p.status?.toLowerCase() === "inprogress")
  const upcomingDeadlines = projects.filter((p) => p.status?.toLowerCase() !== "rejected" && p.status?.toLowerCase() !== "approved")

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">FYP Schedule</h1>
          <p className="text-muted-foreground">Track project timelines and deadlines</p>
        </div>

        {/* Statistics */}
        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardContent className="flex items-center gap-4 p-6">
              <div className="p-3 rounded-full bg-blue-100 text-blue-600">
                <FileText className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Active Projects</p>
                <p className="text-2xl font-bold">{inProgressProjects.length}</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-center gap-4 p-6">
              <div className="p-3 rounded-full bg-yellow-100 text-yellow-600">
                <AlertCircle className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Upcoming Deadlines</p>
                <p className="text-2xl font-bold">{upcomingDeadlines.length}</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-center gap-4 p-6">
              <div className="p-3 rounded-full bg-green-100 text-green-600">
                <Calendar className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Projects</p>
                <p className="text-2xl font-bold">{projects.length}</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Active Projects Timeline */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Active Projects Timeline
            </CardTitle>
          </CardHeader>
          <CardContent>
            {inProgressProjects.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">No active projects</p>
            ) : (
              <div className="space-y-4">
                {inProgressProjects.map((project) => (
                  <div key={project.id} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold">{project.title}</h3>
                      <span className="text-sm text-muted-foreground">
                        Started: {new Date(project.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="grid gap-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Student:</span>
                        <span>{project.studentName || `ID: ${project.studentId}`}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Supervisor:</span>
                        <span>{project.supervisorName || "Unassigned"}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Upcoming Deadlines */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-yellow-600" />
              Upcoming Deadlines & Milestones
            </CardTitle>
          </CardHeader>
          <CardContent>
            {upcomingDeadlines.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">No upcoming deadlines</p>
            ) : (
              <div className="space-y-3">
                {upcomingDeadlines.slice(0, 10).map((project) => (
                  <div key={project.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <h3 className="font-medium">{project.title}</h3>
                      <p className="text-sm text-muted-foreground">
                        {project.studentName || `ID: ${project.studentId}`}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">{project.status}</p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(project.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Academic Calendar */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Academic Calendar
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="border-l-4 border-blue-600 pl-4 py-2">
                <p className="font-medium">Fall Semester 2025</p>
                <p className="text-sm text-muted-foreground">FYP Registration: January 2025</p>
              </div>
              <div className="border-l-4 border-green-600 pl-4 py-2">
                <p className="font-medium">Mid-term Presentations</p>
                <p className="text-sm text-muted-foreground">March 2025</p>
              </div>
              <div className="border-l-4 border-yellow-600 pl-4 py-2">
                <p className="font-medium">Final Submissions</p>
                <p className="text-sm text-muted-foreground">June 2025</p>
              </div>
              <div className="border-l-4 border-purple-600 pl-4 py-2">
                <p className="font-medium">Final Presentations & Defense</p>
                <p className="text-sm text-muted-foreground">July 2025</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
