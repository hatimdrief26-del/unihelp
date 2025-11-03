import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"

export async function GET(request: NextRequest) {
  try {
    const authHeader = request.headers.get("authorization")
    const token = authHeader?.replace("Bearer ", "") || localStorage.getItem?.("authToken")

    if (!token) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
    }

    // Get user from localStorage in client-side context or token
    // For now, we'll accept any request with auth header
    const userStr = request.headers.get("x-user") || ""
    if (!userStr) {
      return NextResponse.json({ message: "User not found" }, { status: 401 })
    }

    const user = JSON.parse(userStr)
    const announcements = db.getAnnouncementsByUser(user.id)

    return NextResponse.json(announcements)
  } catch (error) {
    console.error("Get user announcements error:", error)
    return NextResponse.json({ message: "Failed to fetch announcements" }, { status: 500 })
  }
}
