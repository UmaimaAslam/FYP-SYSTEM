import { NextResponse } from "next/server"
import { cookies } from "next/headers"
import { feedback, generateId, getFeedbackByProjectId, getUserById } from "@/lib/data"

export async function GET(request) {
  const cookieStore = await cookies()
  const session = cookieStore.get("session")

  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { searchParams } = new URL(request.url)
  const projectId = searchParams.get("projectId")

  if (!projectId) {
    return NextResponse.json({ error: "Project ID is required" }, { status: 400 })
  }

  const projectFeedback = getFeedbackByProjectId(projectId).map((f) => ({
    ...f,
    supervisor: getUserById(f.supervisorId),
  }))

  return NextResponse.json({ feedback: projectFeedback })
}

export async function POST(request) {
  const cookieStore = await cookies()
  const session = cookieStore.get("session")

  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const user = JSON.parse(session.value)

  if (user.role !== "supervisor") {
    return NextResponse.json({ error: "Only supervisors can add feedback" }, { status: 403 })
  }

  try {
    const body = await request.json()
    const newFeedback = {
      id: generateId(),
      projectId: body.projectId,
      supervisorId: user.id,
      content: body.content,
      createdAt: new Date().toISOString(),
    }

    feedback.push(newFeedback)

    return NextResponse.json({ feedback: newFeedback }, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Failed to add feedback" }, { status: 500 })
  }
}
