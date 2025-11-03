import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    // In production, verify user is admin
    const result = db.deleteAnnouncement(params.id)

    if (!result) {
      return NextResponse.json({ message: "Announcement not found" }, { status: 404 })
    }

    return NextResponse.json({ message: "Announcement deleted" }, { status: 200 })
  } catch (error) {
    console.error("Delete announcement error:", error)
    return NextResponse.json({ message: "Failed to delete announcement" }, { status: 500 })
  }
}
