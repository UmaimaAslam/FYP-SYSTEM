import { NextResponse } from "next/server"
import { cookies } from "next/headers"
import { projects, getUserById } from "@/lib/data"

export async function GET(request, { params }) {
  const cookieStore = await cookies()
  const session = cookieStore.get("session")

  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { id } = await params
  const project = projects.find((p) => p.id === id)

  if (!project) {
    return NextResponse.json({ error: "Project not found" }, { status: 404 })
  }

  const enrichedProject = {
    ...project,
    student: getUserById(project.studentId),
    supervisor: getUserById(project.supervisorId),
    client: project.clientId ? getUserById(project.clientId) : null,
  }

  return NextResponse.json({ project: enrichedProject })
}

export async function PATCH(request, { params }) {
  const cookieStore = await cookies()
  const session = cookieStore.get("session")

  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { id } = await params
  const projectIndex = projects.findIndex((p) => p.id === id)

  if (projectIndex === -1) {
    return NextResponse.json({ error: "Project not found" }, { status: 404 })
  }

  try {
    const body = await request.json()
    const updatedProject = {
      ...projects[projectIndex],
      ...body,
    }

    if (body.status === "approved" && !projects[projectIndex].approvedAt) {
      updatedProject.approvedAt = new Date().toISOString()
    }

    projects[projectIndex] = updatedProject

    return NextResponse.json({ project: updatedProject })
  } catch (error) {
    return NextResponse.json({ error: "Failed to update project" }, { status: 500 })
  }
}

export async function DELETE(request, { params }) {
  const cookieStore = await cookies()
  const session = cookieStore.get("session")

  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const user = JSON.parse(session.value)

  if (user.role !== "admin") {
    return NextResponse.json({ error: "Only admins can delete projects" }, { status: 403 })
  }

  const { id } = await params
  const projectIndex = projects.findIndex((p) => p.id === id)

  if (projectIndex === -1) {
    return NextResponse.json({ error: "Project not found" }, { status: 404 })
  }

  projects.splice(projectIndex, 1)

  return NextResponse.json({ success: true })
}
