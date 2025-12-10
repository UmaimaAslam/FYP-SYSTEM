import { NextResponse } from "next/server"
import { cookies } from "next/headers"
import {
  projects,
  generateId,
  getProjectsByStudentId,
  getProjectsBySupervisorId,
  getProjectsByClientId,
  getUserById,
} from "@/lib/data"

export async function GET(request) {
  const cookieStore = await cookies()
  const session = cookieStore.get("session")

  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const user = JSON.parse(session.value)
  let userProjects = []

  switch (user.role) {
    case "student":
      userProjects = getProjectsByStudentId(user.id)
      break
    case "supervisor":
      userProjects = getProjectsBySupervisorId(user.id)
      break
    case "client":
      userProjects = getProjectsByClientId(user.id)
      break
    case "admin":
      userProjects = projects
      break
    default:
      userProjects = []
  }

  // Enrich with user details
  const enrichedProjects = userProjects.map((project) => ({
    ...project,
    student: getUserById(project.studentId),
    supervisor: getUserById(project.supervisorId),
    client: project.clientId ? getUserById(project.clientId) : null,
  }))

  return NextResponse.json({ projects: enrichedProjects })
}

export async function POST(request) {
  const cookieStore = await cookies()
  const session = cookieStore.get("session")

  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const user = JSON.parse(session.value)

  if (user.role !== "student") {
    return NextResponse.json({ error: "Only students can submit projects" }, { status: 403 })
  }

  try {
    const body = await request.json()
    const newProject = {
      id: generateId(),
      title: body.title,
      description: body.description,
      studentId: user.id,
      supervisorId: body.supervisorId,
      clientId: body.clientId || null,
      status: "pending",
      submittedAt: new Date().toISOString(),
      approvedAt: null,
      asIsProcess: body.asIsProcess || "",
      toBeProcess: body.toBeProcess || "",
      progress: 0,
      documents: [],
    }

    projects.push(newProject)

    return NextResponse.json({ project: newProject }, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Failed to create project" }, { status: 500 })
  }
}
