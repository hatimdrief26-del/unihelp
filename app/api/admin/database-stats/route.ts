import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"

export async function GET(request: NextRequest) {
  try {
    const stats = {
      totalUsers: db.getAllUsers().length,
      totalAnnouncements: db.getAllAnnouncements().length,
      offres: db.getAnnouncementsByType("offre").length,
      demandes: db.getAnnouncementsByType("demande").length,
      users: db.getAllUsers().map((u) => ({
        id: u.id,
        nom: u.nom,
        email: u.email,
        role: u.role,
      })),
    }

    return NextResponse.json(stats, { status: 200 })
  } catch (error) {
    return NextResponse.json({ message: "Error fetching stats", error: String(error) }, { status: 500 })
  }
}
