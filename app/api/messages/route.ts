import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"

export async function GET(request: NextRequest) {
  try {
    // Get current user from headers (would be set by middleware in production)
    const userStr = request.headers.get("x-user")
    const currentUser = userStr ? JSON.parse(userStr) : null

    if (!currentUser) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
    }

    const messages = db.getUserMessages(currentUser.id)

    return NextResponse.json(messages)
  } catch (error) {
    console.error("Get messages error:", error)
    return NextResponse.json({ message: "Failed to fetch messages" }, { status: 500 })
  }
}
