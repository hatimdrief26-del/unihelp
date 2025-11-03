import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"

export async function GET(request: NextRequest) {
  try {
    const users = db.getAllUsers()

    // Filter out sensitive data
    const safeUsers = users.map((u) => ({
      id: u.id,
      nom: u.nom,
      email: u.email,
      role: u.role,
      date_inscription: u.date_inscription,
    }))

    return NextResponse.json(safeUsers)
  } catch (error) {
    console.error("Get users error:", error)
    return NextResponse.json({ message: "Failed to fetch users" }, { status: 500 })
  }
}
