"use client"

import { useEffect, useState } from "react"
import { useAuth } from "@/lib/hooks/use-auth"
import { api } from "@/lib/api"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Plus, Loader2 } from "lucide-react"
import Link from "next/link"

export default function AdminUsersPage() {
  const { user: currentUser, loading: authLoading } = useAuth()
  const [users, setUsers] = useState([])
  const [supervisors, setSupervisors] = useState([])
  const [loading, setLoading] = useState(true)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const [filter, setFilter] = useState("all")

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "Student",
    department: "",
    studentId: "",
    supervisorId: "",
    company: "",
  })

  useEffect(() => {
    if (currentUser) {
      fetchUsers()
    }
  }, [currentUser])

  async function fetchUsers() {
    try {
      const data = await api.getUsers()
      const allUsers = Array.isArray(data) ? data : data.users || []
      setUsers(allUsers)
      setSupervisors(allUsers.filter((u) => u.role === "Supervisor" || u.role === "supervisor"))
    } catch (err) {
      setError("Failed to load users. Make sure your .NET backend is running.")
      console.error("Failed to fetch users:", err)
    } finally {
      setLoading(false)
    }
  }

  async function handleCreateUser(e) {
    e.preventDefault()
    setSubmitting(true)
    setError("")

    try {
      await api.createUser(formData)
      setSuccess("User created successfully")
      setDialogOpen(false)
      setFormData({
        name: "",
        email: "",
        password: "",
        role: "Student",
        department: "",
        studentId: "",
        supervisorId: "",
        company: "",
      })
      fetchUsers()
    } catch (err) {
      setError(err.message || "Failed to create user")
    } finally {
      setSubmitting(false)
    }
  }

  const filteredUsers = filter === "all" ? users : users.filter((u) => u.role?.toLowerCase() === filter.toLowerCase())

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
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Manage Users</h1>
            <p className="text-muted-foreground">Create and manage system users</p>
          </div>
          <div className="flex gap-2">
            <Button asChild variant="default">
              <Link href="/dashboard/admin/register">
                <Plus className="mr-2 h-4 w-4" />
                Register New User
              </Link>
            </Button>
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
              <DialogTrigger asChild>
                <Button variant="outline">
                  <Plus className="mr-2 h-4 w-4" />
                  Quick Add
                </Button>
              </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Create New User</DialogTitle>
                <DialogDescription>Add a new user to the system</DialogDescription>
              </DialogHeader>
              <form onSubmit={handleCreateUser} className="space-y-4">
                {error && (
                  <Alert variant="destructive">
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                )}

                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="role">Role</Label>
                  <Select value={formData.role} onValueChange={(value) => setFormData({ ...formData, role: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Student">Student</SelectItem>
                      <SelectItem value="Supervisor">Supervisor</SelectItem>
                      <SelectItem value="Client">Client</SelectItem>
                      <SelectItem value="Admin">Admin</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="department">Department</Label>
                  <Input
                    id="department"
                    value={formData.department}
                    onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                  />
                </div>

                {formData.role === "Student" && (
                  <>
                    <div className="space-y-2">
                      <Label htmlFor="studentId">Student ID</Label>
                      <Input
                        id="studentId"
                        value={formData.studentId}
                        onChange={(e) => setFormData({ ...formData, studentId: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="supervisorId">Supervisor</Label>
                      <Select
                        value={formData.supervisorId}
                        onValueChange={(value) => setFormData({ ...formData, supervisorId: value })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select supervisor" />
                        </SelectTrigger>
                        <SelectContent>
                          {supervisors.map((sup) => (
                            <SelectItem key={sup.id} value={sup.id}>
                              {sup.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </>
                )}

                {formData.role === "Client" && (
                  <div className="space-y-2">
                    <Label htmlFor="company">Company</Label>
                    <Input
                      id="company"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    />
                  </div>
                )}

                <div className="flex justify-end gap-2">
                  <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" disabled={submitting}>
                    {submitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Create User
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {success && (
          <Alert>
            <AlertDescription>{success}</AlertDescription>
          </Alert>
        )}

        {/* Filter */}
        <div className="flex gap-2 flex-wrap">
          <Button variant={filter === "all" ? "default" : "outline"} size="sm" onClick={() => setFilter("all")}>
            All ({users.length})
          </Button>
          <Button variant={filter === "student" ? "default" : "outline"} size="sm" onClick={() => setFilter("student")}>
            Students ({users.filter((u) => u.role?.toLowerCase() === "student").length})
          </Button>
          <Button
            variant={filter === "supervisor" ? "default" : "outline"}
            size="sm"
            onClick={() => setFilter("supervisor")}
          >
            Supervisors ({users.filter((u) => u.role?.toLowerCase() === "supervisor").length})
          </Button>
          <Button variant={filter === "client" ? "default" : "outline"} size="sm" onClick={() => setFilter("client")}>
            Clients ({users.filter((u) => u.role?.toLowerCase() === "client").length})
          </Button>
        </div>

        {/* Users List */}
        <Card>
          <CardHeader>
            <CardTitle>Users ({filteredUsers.length})</CardTitle>
            <CardDescription>All registered users in the system</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredUsers.map((user) => (
                <div key={user.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-4">
                    <Avatar>
                      <AvatarFallback>
                        {user.name
                          ?.split(" ")
                          .map((n) => n[0])
                          .join("") || "U"}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold">{user.name}</p>
                      <p className="text-sm text-muted-foreground">{user.email}</p>
                      {user.department && <p className="text-xs text-muted-foreground">{user.department}</p>}
                    </div>
                  </div>
                  <RoleBadge role={user.role} />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}

function RoleBadge({ role }) {
  const normalizedRole = role?.toLowerCase()
  const variants = {
    admin: "bg-purple-100 text-purple-800",
    supervisor: "bg-green-100 text-green-800",
    student: "bg-blue-100 text-blue-800",
    client: "bg-orange-100 text-orange-800",
  }
  return <Badge className={variants[normalizedRole] || "bg-gray-100 text-gray-800"}>{role}</Badge>
}
