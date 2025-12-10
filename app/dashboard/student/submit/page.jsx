"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/hooks/use-auth"
import { api } from "@/lib/api"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Loader2 } from "lucide-react"

export default function SubmitProposalPage() {
  const router = useRouter()
  const { user, loading: authLoading } = useAuth()
  const [supervisors, setSupervisors] = useState([])
  const [clients, setClients] = useState([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState("")

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    supervisorId: "",
    clientId: "",
    asIsProcess: "",
    toBeProcess: "",
  })

  useEffect(() => {
    if (user) {
      fetchUsers()
    }
  }, [user])

  async function fetchUsers() {
    try {
      const [supervisorsData, clientsData] = await Promise.all([
        api.getSupervisors(),
        api.getClients()
      ])
      setSupervisors(Array.isArray(supervisorsData) ? supervisorsData : [])
      setClients(Array.isArray(clientsData) ? clientsData : [])
    } catch (err) {
      console.error("Failed to fetch users:", err)
      setError("Failed to load supervisors and clients. Make sure your .NET backend is running.")
    } finally {
      setLoading(false)
    }
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError("")
    setSubmitting(true)

    try {
      await api.createProject({
        title: formData.title,
        description: formData.description,
        supervisorId: formData.supervisorId ? parseInt(formData.supervisorId) : null,
        clientId: formData.clientId && formData.clientId !== "none" ? parseInt(formData.clientId) : null,
        documentUrl: formData.documentUrl || null,
      })
      router.push("/dashboard/student/projects")
    } catch (err) {
      setError(err.message || "Failed to submit proposal")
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

  return (
    <DashboardLayout>
      <div className="max-w-2xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle>Submit FYP Proposal</CardTitle>
            <CardDescription>Fill in the details for your final year project proposal</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <Alert variant="destructive">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <div className="space-y-2">
                <Label htmlFor="title">Project Title *</Label>
                <Input
                  id="title"
                  placeholder="Enter your project title"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description *</Label>
                <Textarea
                  id="description"
                  placeholder="Describe your project in detail"
                  rows={4}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="supervisor">Supervisor *</Label>
                <Select
                  value={formData.supervisorId}
                  onValueChange={(value) => setFormData({ ...formData, supervisorId: value })}
                  required
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select a supervisor" />
                  </SelectTrigger>
                  <SelectContent>
                    {supervisors.map((sup) => (
                      <SelectItem key={sup.id} value={sup.id}>
                        {sup.name} {sup.department ? `- ${sup.department}` : ""}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="client">Client (Optional)</Label>
                <Select
                  value={formData.clientId}
                  onValueChange={(value) => setFormData({ ...formData, clientId: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select a client (optional)" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">No Client</SelectItem>
                    {clients.map((client) => (
                      <SelectItem key={client.id} value={client.id}>
                        {client.name} {client.company ? `- ${client.company}` : ""}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="asIs">AS-IS Process</Label>
                <Textarea
                  id="asIs"
                  placeholder="Describe the current state/process that your project aims to improve"
                  rows={3}
                  value={formData.asIsProcess}
                  onChange={(e) => setFormData({ ...formData, asIsProcess: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="toBe">TO-BE Process</Label>
                <Textarea
                  id="toBe"
                  placeholder="Describe the future state/process after your project is implemented"
                  rows={3}
                  value={formData.toBeProcess}
                  onChange={(e) => setFormData({ ...formData, toBeProcess: e.target.value })}
                />
              </div>

              <div className="flex justify-end gap-4">
                <Button type="button" variant="outline" onClick={() => router.back()}>
                  Cancel
                </Button>
                <Button type="submit" disabled={submitting}>
                  {submitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Submit Proposal
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
