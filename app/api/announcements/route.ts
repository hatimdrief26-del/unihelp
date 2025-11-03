import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"
import { ensureDataInitialized } from "@/lib/db-init"

export async function GET(request: NextRequest) {
  try {
    ensureDataInitialized()

    const announcements = db.getAllAnnouncements()

    // Enrich with user data
    const enriched = announcements.map((a) => ({
      ...a,
      user: db.getUserById(a.user_id),
    }))

    return NextResponse.json(enriched)
  } catch (error) {
    console.error("Get announcements error:", error)
    return NextResponse.json({ message: "Failed to fetch announcements" }, { status: 500 })
  }
}
