import { NextResponse } from "next/server"
import { cookies } from "next/headers"
import { notifications, generateId, getNotificationsByUserId } from "@/lib/data"

export async function GET() {
  const cookieStore = await cookies()
  const session = cookieStore.get("session")

  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const user = JSON.parse(session.value)
  const userNotifications = getNotificationsByUserId(user.id)

  return NextResponse.json({ notifications: userNotifications })
}

export async function POST(request) {
  const cookieStore = await cookies()
  const session = cookieStore.get("session")

  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    const body = await request.json()
    const newNotification = {
      id: generateId(),
      userId: body.userId,
      message: body.message,
      read: false,
      createdAt: new Date().toISOString(),
    }

    notifications.push(newNotification)

    return NextResponse.json({ notification: newNotification }, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Failed to create notification" }, { status: 500 })
  }
}

export async function PATCH(request) {
  const cookieStore = await cookies()
  const session = cookieStore.get("session")

  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const user = JSON.parse(session.value)

  // Mark all user notifications as read
  notifications.forEach((n) => {
    if (n.userId === user.id) {
      n.read = true
    }
  })

  return NextResponse.json({ success: true })
}
