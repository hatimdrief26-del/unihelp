import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"

export async function POST(request: NextRequest) {
  try {
    const { user_id, titre, description, type, category } = await request.json()

    // Validation
    if (!user_id || !titre || !description || !type) {
      return NextResponse.json({ message: "Missing required fields" }, { status: 400 })
    }

    // Verify user exists
    const user = db.getUserById(user_id)
    if (!user) {
      return NextResponse.json({ message: "User not found" }, { status: 404 })
    }

    // Create announcement
    const announcement = db.createAnnouncement({
      user_id,
      titre,
      description,
      type,
      category: category || "Other",
      date_pub: new Date().toISOString(),
      status: "active",
    })

    return NextResponse.json(announcement, { status: 201 })
  } catch (error) {
    console.error("Create announcement error:", error)
    return NextResponse.json({ message: "Failed to create announcement" }, { status: 500 })
  }
}
