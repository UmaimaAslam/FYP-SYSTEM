import { NextResponse } from "next/server"
import { cookies } from "next/headers"
import { analyses, generateId, getAnalysesByProjectId } from "@/lib/data"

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

  const projectAnalyses = getAnalysesByProjectId(projectId)

  return NextResponse.json({ analyses: projectAnalyses })
}

export async function POST(request) {
  const cookieStore = await cookies()
  const session = cookieStore.get("session")

  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    const body = await request.json()
    const newAnalysis = {
      id: generateId(),
      projectId: body.projectId,
      type: body.type,
      title: body.title,
      data: body.data,
      createdAt: new Date().toISOString(),
    }

    analyses.push(newAnalysis)

    return NextResponse.json({ analysis: newAnalysis }, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Failed to create analysis" }, { status: 500 })
  }
}
