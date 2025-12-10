"use client"

import { useEffect, useState } from "react"
import { useAuth } from "@/lib/hooks/use-auth"
import { api } from "@/lib/api"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { MessageSquare } from "lucide-react"

export default function StudentFeedbackPage() {
  const { user, loading: authLoading } = useAuth()
  const [projects, setProjects] = useState([])
  const [feedbackByProject, setFeedbackByProject] = useState({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    if (user) {
      fetchData()
    }
  }, [user])

  async function fetchData() {
    try {
      const projectsData = await api.getProjects()
      const userProjects = Array.isArray(projectsData) ? projectsData : []
      setProjects(userProjects)

      // Fetch feedback for each project
      const feedbackPromises = userProjects.map((project) => api.getFeedback(project.id).catch(() => []))

      const feedbackResults = await Promise.all(feedbackPromises)
      const feedbackMap = {}
      userProjects.forEach((project, index) => {
        const feedbackData = feedbackResults[index]
        feedbackMap[project.id] = Array.isArray(feedbackData) ? feedbackData : feedbackData.feedback || []
      })
      setFeedbackByProject(feedbackMap)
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

  const totalFeedback = Object.values(feedbackByProject).flat().length

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Feedback</h1>
          <p className="text-muted-foreground">Review feedback from your supervisors</p>
        </div>

        {error && (
          <Card className="border-destructive">
            <CardContent className="pt-6">
              <p className="text-destructive">{error}</p>
            </CardContent>
          </Card>
        )}

        {totalFeedback === 0 && !error ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <MessageSquare className="h-12 w-12 text-muted-foreground/50" />
              <p className="mt-4 text-muted-foreground">No feedback received yet</p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-6">
            {projects.map((project) => {
              const projectFeedback = feedbackByProject[project.id] || []
              if (projectFeedback.length === 0) return null

              return (
                <Card key={project.id}>
                  <CardHeader>
                    <CardTitle>{project.title}</CardTitle>
                    <CardDescription>{projectFeedback.length} feedback items</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {projectFeedback.map((item) => (
                      <div key={item.id} className="border-l-2 border-primary pl-4 py-2">
                        <div className="flex items-center justify-between">
                          <p className="font-medium text-sm">
                            {item.fromUserName || item.supervisor?.name || "Supervisor"}
                          </p>
                          <span className="text-xs text-muted-foreground">
                            {new Date(item.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                        <p className="mt-1 text-muted-foreground">{item.content}</p>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              )
            })}
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
