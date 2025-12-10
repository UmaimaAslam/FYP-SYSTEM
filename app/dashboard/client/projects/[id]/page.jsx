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
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowLeft, FileText, BarChart3 } from "lucide-react"

export default function ClientProjectDetailPage() {
  const params = useParams()
  const { user, loading: authLoading } = useAuth()
  const [project, setProject] = useState(null)
  const [analyses, setAnalyses] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    if (user && params.id) {
      fetchData()
    }
  }, [user, params.id])

  async function fetchData() {
    try {
      const [projectData, analysesData] = await Promise.all([
        api.getProjectById(params.id),
        api.getAnalyses(params.id).catch(() => []),
      ])
      setProject(projectData.project || projectData)
      setAnalyses(Array.isArray(analysesData) ? analysesData : analysesData.analyses || [])
    } catch (err) {
      setError("Failed to load project. Make sure your .NET backend is running.")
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

  if (error || !project) {
    return (
      <DashboardLayout>
        <div className="text-center py-12">
          <p className="text-muted-foreground">{error || "Project not found"}</p>
          <Link href="/dashboard/client/projects">
            <Button className="mt-4">Back to Projects</Button>
          </Link>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Link href="/dashboard/client/projects">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div className="flex-1">
            <h1 className="text-2xl font-bold">{project.title}</h1>
            <p className="text-muted-foreground">
              Started: {new Date(project.submittedAt || project.createdAt).toLocaleDateString()}
            </p>
          </div>
          <StatusBadge status={project.status} />
        </div>

        <Tabs defaultValue="overview">
          <TabsList>
            <TabsTrigger value="overview">
              <FileText className="mr-2 h-4 w-4" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="analysis">
              <BarChart3 className="mr-2 h-4 w-4" />
              Analysis Reports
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
                  <CardDescription>Current state being addressed</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm">{project.asIsProcess || "Not documented"}</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>TO-BE Process</CardTitle>
                  <CardDescription>Expected outcome</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm">{project.toBeProcess || "Not documented"}</p>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Progress</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Overall Completion</span>
                  <span className="text-sm font-medium">{project.progress || 0}%</span>
                </div>
                <Progress value={project.progress || 0} className="h-3" />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Team</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-4 md:grid-cols-2">
                <div>
                  <p className="text-sm font-medium">Student</p>
                  <p className="text-muted-foreground">{project.studentName || project.student?.name}</p>
                  <p className="text-xs text-muted-foreground">{project.student?.email}</p>
                </div>
                <div>
                  <p className="text-sm font-medium">Supervisor</p>
                  <p className="text-muted-foreground">{project.supervisorName || project.supervisor?.name}</p>
                  <p className="text-xs text-muted-foreground">{project.supervisor?.email}</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analysis" className="space-y-4">
            {analyses.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center">
                  <BarChart3 className="mx-auto h-12 w-12 text-muted-foreground/50" />
                  <p className="mt-4 text-muted-foreground">No analysis reports available yet</p>
                </CardContent>
              </Card>
            ) : (
              analyses.map((analysis) => (
                <Card key={analysis.id}>
                  <CardHeader>
                    <CardTitle className="text-base">{analysis.title || analysis.type}</CardTitle>
                    <CardDescription>Type: {analysis.type}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <AnalysisContent analysis={analysis} />
                  </CardContent>
                </Card>
              ))
            )}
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

function AnalysisContent({ analysis }) {
  const { type, data } = analysis

  if (!data) {
    return <p className="text-sm text-muted-foreground">No analysis data available</p>
  }

  if (type === "value-added") {
    return (
      <div className="space-y-4">
        <div>
          <p className="text-sm font-medium text-green-600">Value-Added Activities</p>
          <ul className="list-disc list-inside text-sm mt-1">
            {data.valueAddedActivities?.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-medium text-red-600">Non Value-Added Activities</p>
          <ul className="list-disc list-inside text-sm mt-1">
            {data.nonValueAddedActivities?.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>
        {data.valueAddedPercentage && (
          <div className="flex items-center gap-2">
            <span className="text-sm">Value-Added Percentage:</span>
            <Badge>{data.valueAddedPercentage}%</Badge>
          </div>
        )}
      </div>
    )
  }

  if (type === "flow") {
    return (
      <div className="space-y-4">
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <p className="text-sm font-medium">Current Flow Time</p>
            <p className="text-lg font-bold text-red-600">{data.currentFlowTime}</p>
          </div>
          <div>
            <p className="text-sm font-medium">Proposed Flow Time</p>
            <p className="text-lg font-bold text-green-600">{data.proposedFlowTime}</p>
          </div>
        </div>
        {data.bottlenecks && (
          <div>
            <p className="text-sm font-medium">Bottlenecks Identified</p>
            <ul className="list-disc list-inside text-sm mt-1">
              {data.bottlenecks?.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        )}
        {data.improvements && (
          <div>
            <p className="text-sm font-medium">Proposed Improvements</p>
            <ul className="list-disc list-inside text-sm mt-1">
              {data.improvements?.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    )
  }

  return <pre className="text-xs overflow-auto">{JSON.stringify(data, null, 2)}</pre>
}
