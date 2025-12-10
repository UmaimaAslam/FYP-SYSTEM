"use client"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import Link from "next/link"
import { useAuth } from "@/lib/hooks/use-auth"
import { api } from "@/lib/api"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { ArrowLeft, FileText, MessageSquare, CheckCircle, XCircle, Loader2 } from "lucide-react"

export default function ReviewProjectPage() {
  const params = useParams()
  const { user, loading: authLoading } = useAuth()
  const [project, setProject] = useState(null)
  const [feedback, setFeedback] = useState([])
  const [loading, setLoading] = useState(true)
  const [newFeedback, setNewFeedback] = useState("")
  const [newProgress, setNewProgress] = useState([0])
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  useEffect(() => {
    if (user && params.id) {
      fetchData()
    }
  }, [user, params.id])

  async function fetchData() {
    try {
      const [projectData, feedbackData] = await Promise.all([
        api.getProjectById(params.id),
        api.getFeedback(params.id).catch(() => []),
      ])
      const proj = projectData.project || projectData
      setProject(proj)
      setFeedback(Array.isArray(feedbackData) ? feedbackData : feedbackData.feedback || [])
      if (proj) {
        setNewProgress([proj.progress || 0])
      }
    } catch (err) {
      setError("Failed to load project. Make sure your .NET backend is running.")
      console.error("Failed to fetch data:", err)
    } finally {
      setLoading(false)
    }
  }

  async function handleAddFeedback() {
    if (!newFeedback.trim()) return

    setSubmitting(true)
    setError("")

    try {
      await api.createFeedback({
        projectId: params.id,
        content: newFeedback,
      })
      setNewFeedback("")
      setSuccess("Feedback added successfully")
      fetchData()
    } catch (err) {
      setError(err.message || "Failed to add feedback")
    } finally {
      setSubmitting(false)
    }
  }

  async function handleUpdateStatus(status) {
    setSubmitting(true)
    setError("")

    try {
      if (status === "Approved" || status === "approved") {
        await api.approveProject(params.id)
      } else {
        await api.rejectProject(params.id, "Rejected by supervisor")
      }
      setSuccess(`Project ${status}`)
      fetchData()
    } catch (err) {
      setError(err.message || "Failed to update status")
    } finally {
      setSubmitting(false)
    }
  }

  async function handleUpdateProgress() {
    setSubmitting(true)
    setError("")

    try {
      await api.updateProject(params.id, { progress: newProgress[0] })
      setSuccess("Progress updated")
      fetchData()
    } catch (err) {
      setError(err.message || "Failed to update progress")
    } finally {
      setSubmitting(false)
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

  if (!project) {
    return (
      <DashboardLayout>
        <div className="text-center py-12">
          <p className="text-muted-foreground">{error || "Project not found"}</p>
          <Link href="/dashboard/supervisor/review">
            <Button className="mt-4">Back to Reviews</Button>
          </Link>
        </div>
      </DashboardLayout>
    )
  }

  const isPending = project.status?.toLowerCase() === "pending"

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Link href="/dashboard/supervisor/review">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div className="flex-1">
            <h1 className="text-2xl font-bold">{project.title}</h1>
            <p className="text-muted-foreground">Student: {project.studentName || project.student?.name}</p>
          </div>
          <StatusBadge status={project.status} />
        </div>

        {error && (
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
        {success && (
          <Alert>
            <AlertDescription>{success}</AlertDescription>
          </Alert>
        )}

        <Tabs defaultValue="overview">
          <TabsList>
            <TabsTrigger value="overview">
              <FileText className="mr-2 h-4 w-4" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="feedback">
              <MessageSquare className="mr-2 h-4 w-4" />
              Feedback
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Project Description</CardTitle>
              </CardHeader>
              <CardContent>
                <p>{project.description}</p>
              </CardContent>
            </Card>

            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>AS-IS Process</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm">{project.asIsProcess || "Not documented"}</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>TO-BE Process</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm">{project.toBeProcess || "Not documented"}</p>
                </CardContent>
              </Card>
            </div>

            {/* Update Progress */}
            <Card>
              <CardHeader>
                <CardTitle>Update Progress</CardTitle>
                <CardDescription>Adjust the project completion percentage</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <Label>Progress: {newProgress[0]}%</Label>
                  </div>
                  <Slider value={newProgress} onValueChange={setNewProgress} max={100} step={5} />
                </div>
                <Button onClick={handleUpdateProgress} disabled={submitting}>
                  {submitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Update Progress
                </Button>
              </CardContent>
            </Card>

            {/* Review Actions */}
            {isPending && (
              <Card>
                <CardHeader>
                  <CardTitle>Review Actions</CardTitle>
                  <CardDescription>Approve or reject this project proposal</CardDescription>
                </CardHeader>
                <CardContent className="flex gap-4">
                  <Button
                    onClick={() => handleUpdateStatus("Approved")}
                    disabled={submitting}
                    className="bg-green-600 hover:bg-green-700"
                  >
                    {submitting ? (
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    ) : (
                      <CheckCircle className="mr-2 h-4 w-4" />
                    )}
                    Approve
                  </Button>
                  <Button onClick={() => handleUpdateStatus("Rejected")} disabled={submitting} variant="destructive">
                    {submitting ? (
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    ) : (
                      <XCircle className="mr-2 h-4 w-4" />
                    )}
                    Reject
                  </Button>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="feedback" className="space-y-6">
            {/* Add Feedback */}
            <Card>
              <CardHeader>
                <CardTitle>Add Feedback</CardTitle>
                <CardDescription>Provide feedback to the student</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Textarea
                  placeholder="Write your feedback here..."
                  rows={4}
                  value={newFeedback}
                  onChange={(e) => setNewFeedback(e.target.value)}
                />
                <Button onClick={handleAddFeedback} disabled={submitting || !newFeedback.trim()}>
                  {submitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Submit Feedback
                </Button>
              </CardContent>
            </Card>

            {/* Previous Feedback */}
            <Card>
              <CardHeader>
                <CardTitle>Previous Feedback</CardTitle>
              </CardHeader>
              <CardContent>
                {feedback.length === 0 ? (
                  <p className="text-center text-muted-foreground py-4">No feedback yet</p>
                ) : (
                  <div className="space-y-4">
                    {feedback.map((item) => (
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
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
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
