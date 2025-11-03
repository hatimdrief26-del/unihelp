import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"
import { hashPassword } from "@/lib/auth"

/**
 * API ENDPOINT TO POPULATE DATABASE
 * LOCATION: /app/api/admin/populate-db/route.ts
 *
 * This endpoint allows you to populate the database with custom data
 * POST request with JSON body containing users and announcements
 */

export async function POST(request: NextRequest) {
  try {
    const { users, announcements } = await request.json()

    console.log("[v0] Starting database population...")

    const createdUsers: { [key: string]: any } = {}

    // Create users
    if (users && Array.isArray(users)) {
      for (const userData of users) {
        const user = db.createUser({
          nom: userData.nom,
          email: userData.email,
          password_hash: hashPassword(userData.password),
          role: userData.role || "etudiant",
          date_inscription: new Date().toISOString(),
        })
        createdUsers[userData.email] = user
        console.log(`[v0] Created user: ${userData.email}`)
      }
    }

    // Create announcements
    if (announcements && Array.isArray(announcements)) {
      const userEmails = Object.keys(createdUsers)
      let announcementIndex = 0

      for (const announcementData of announcements) {
        // Distribute announcements among users
        const userEmail = userEmails[announcementIndex % userEmails.length]
        const user = createdUsers[userEmail]

        if (user) {
          db.createAnnouncement({
            user_id: user.id,
            titre: announcementData.titre,
            description: announcementData.description,
            type: announcementData.type,
            category: announcementData.category,
            date_pub: new Date().toISOString(),
            status: "active",
          })
          console.log(`[v0] Created announcement: ${announcementData.titre}`)
        }

        announcementIndex++
      }
    }

    const stats = {
      totalUsers: db.getAllUsers().length,
      totalAnnouncements: db.getAllAnnouncements().length,
      offres: db.getAnnouncementsByType("offre").length,
      demandes: db.getAnnouncementsByType("demande").length,
    }

    console.log("[v0] Database population complete:", stats)

    return NextResponse.json(
      {
        message: "Database populated successfully",
        stats,
      },
      { status: 200 },
    )
  } catch (error) {
    console.error("[v0] Population error:", error)
    return NextResponse.json({ message: "Population failed", error: String(error) }, { status: 500 })
  }
}
