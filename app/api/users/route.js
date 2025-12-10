import { NextResponse } from "next/server"
import { cookies } from "next/headers"
import { users, generateId } from "@/lib/data"

export async function GET(request) {
  const cookieStore = await cookies()
  const session = cookieStore.get("session")

  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { searchParams } = new URL(request.url)
  const role = searchParams.get("role")

  let filteredUsers = users

  if (role) {
    filteredUsers = users.filter((u) => u.role === role)
  }

  // Remove passwords from response
  const safeUsers = filteredUsers.map(({ password, ...user }) => user)

  return NextResponse.json({ users: safeUsers })
}

export async function POST(request) {
  const cookieStore = await cookies()
  const session = cookieStore.get("session")

  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const currentUser = JSON.parse(session.value)

  if (currentUser.role !== "admin") {
    return NextResponse.json({ error: "Only admins can create users" }, { status: 403 })
  }

  try {
    const body = await request.json()
    const newUser = {
      id: generateId(),
      email: body.email,
      password: body.password || "password123",
      name: body.name,
      role: body.role,
      department: body.department || "",
      createdAt: new Date().toISOString(),
      ...(body.role === "student" && {
        studentId: body.studentId,
        supervisorId: body.supervisorId,
      }),
      ...(body.role === "supervisor" && {
        expertise: body.expertise || [],
      }),
      ...(body.role === "client" && {
        company: body.company,
      }),
    }

    users.push(newUser)

    const { password, ...safeUser } = newUser

    return NextResponse.json({ user: safeUser }, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Failed to create user" }, { status: 500 })
  }
}
