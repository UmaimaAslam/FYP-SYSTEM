"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { useAuth } from "@/lib/hooks/use-auth"
import { api } from "@/lib/api"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { ArrowLeft, CheckCircle, XCircle, Clock, User, Building, GraduationCap, FileText, MessageSquare } from "lucide-react"
import Link from "next/link"

export default function CoordinatorProjectDetailsPage() {
  const params = useParams()
  const router = useRouter()
  const { user } = useAuth()
  const [project, setProject] = useState(null)
  const [feedbacks, setFeedbacks] = useState([])
  const [analyses, setAnalyses] = useState([])
  const [loading, setLoading] = useState(true)
  const [updating, setUpdating] = useState(false)
  const [newStatus, setNewStatus] = useState("")
  const [coordinatorNotes, setCoordinatorNotes] = useState("")

  useEffect(() => {
    fetchProjectDetails()
  }, [params.id])

  async function fetchProjectDetails() {
    try {
      const projectData = await api.getProject(params.id)
      setProject(projectData)
      setNewStatus(projectData.status)

      const [feedbacksData, analysesData] = await Promise.all([
        api.getFeedbacks(params.id).catch(() => []),
        api.getAnalyses(params.id).catch(() => []),
      ])

      setFeedbacks(Array.isArray(feedbacksData) ? feedbacksData : [])
      setAnalyses(Array.isArray(analysesData) ? analysesData : [])
    } catch (err) {
      console.error("Failed to fetch project:", err)
    } finally {
      setLoading(false)
    }
  }

  async function handleStatusUpdate() {
    setUpdating(true)
    try {
      await api.updateProject(params.id, {
        ...project,
        status: newStatus,
      })

      // Add coordinator feedback if notes provided
      if (coordinatorNotes.trim()) {
        await api.addFeedback({
          projectId: parseInt(params.id),
          userId: user.id,
          comments: coordinatorNotes,
        })
      }

      alert("Project status updated successfully")
      router.push("/dashboard/coordinator/projects")
    } catch (err) {
      console.error("Failed to update project:", err)
      alert("Failed to update project status")
    } finally {
      setUpdating(false)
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

  if (!project) {
    return (
      <DashboardLayout>
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-lg">Project not found</p>
            <Button asChild className="mt-4">
              <Link href="/dashboard/coordinator/projects">Back to Projects</Link>
            </Button>
          </CardContent>
        </Card>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Button asChild variant="outline" size="icon">
            <Link href="/dashboard/coordinator/projects">
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>
          <div>
            <h1 className="text-3xl font-bold">{project.title}</h1>
            <p className="text-muted-foreground">Project Details & Coordination</p>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Project Information */}
          <Card>
            <CardHeader>
              <CardTitle>Project Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start gap-3">
                <FileText className="h-5 w-5 text-muted-foreground mt-0.5" />
                <div>
                  <p className="text-sm text-muted-foreground">Description</p>
                  <p className="text-sm">{project.description || "No description provided"}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <GraduationCap className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Student</p>
                  <p className="font-medium">{project.studentName || `ID: ${project.studentId}`}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <User className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Supervisor</p>
                  <p className="font-medium">{project.supervisorName || "Unassigned"}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Building className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Client</p>
                  <p className="font-medium">{project.clientName || "Unassigned"}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Status</p>
                  <StatusBadge status={project.status} />
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Created</p>
                  <p className="font-medium">{new Date(project.createdAt).toLocaleString()}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Coordinator Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Coordinator Actions</CardTitle>
              <CardDescription>Update project status and add notes</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Update Status</label>
                <Select value={newStatus} onValueChange={setNewStatus}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Draft">Draft</SelectItem>
                    <SelectItem value="Submitted">Submitted</SelectItem>
                    <SelectItem value="Pending">Pending</SelectItem>
                    <SelectItem value="Approved">Approved</SelectItem>
                    <SelectItem value="Rejected">Rejected</SelectItem>
                    <SelectItem value="In Progress">In Progress</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Coordinator Notes</label>
                <Textarea
                  placeholder="Add your feedback or notes for this project..."
                  value={coordinatorNotes}
                  onChange={(e) => setCoordinatorNotes(e.target.value)}
                  rows={4}
                />
              </div>

              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button className="w-full" disabled={updating || newStatus === project.status}>
                    <CheckCircle className="h-4 w-4 mr-2" />
                    {updating ? "Updating..." : "Update Project"}
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Confirm Status Update</AlertDialogTitle>
                    <AlertDialogDescription>
                      Are you sure you want to update this project's status to "{newStatus}"?
                      {coordinatorNotes && " Your notes will be added as feedback."}
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={handleStatusUpdate}>Confirm</AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </CardContent>
          </Card>
        </div>

        {/* Feedback History */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageSquare className="h-5 w-5" />
              Feedback History
            </CardTitle>
          </CardHeader>
          <CardContent>
            {feedbacks.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">No feedback yet</p>
            ) : (
              <div className="space-y-4">
                {feedbacks.map((feedback) => (
                  <div key={feedback.id} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <p className="font-medium">{feedback.userName || `User ID: ${feedback.userId}`}</p>
                      <p className="text-sm text-muted-foreground">
                        {new Date(feedback.createdAt).toLocaleString()}
                      </p>
                    </div>
                    <p className="text-sm">{feedback.comments}</p>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Analyses */}
        {analyses.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Analysis Reports</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {analyses.map((analysis) => (
                  <div key={analysis.id} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <p className="font-medium">{analysis.analysisType}</p>
                      <Badge variant="outline">Score: {analysis.score}%</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{analysis.result}</p>
                    {analysis.details && (
                      <p className="text-sm mt-2">{analysis.details}</p>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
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
    inprogress: "bg-blue-100 text-blue-800",
  }
  return (
    <Badge variant="secondary" className={variants[normalizedStatus] || variants.pending}>
      {status}
    </Badge>
  )
}
