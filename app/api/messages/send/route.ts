import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"

export async function POST(request: NextRequest) {
  try {
    const { sender_id, receiver_id, contenu } = await request.json()

    // Validation
    if (!sender_id || !receiver_id || !contenu) {
      return NextResponse.json({ message: "Missing required fields" }, { status: 400 })
    }

    if (sender_id === receiver_id) {
      return NextResponse.json({ message: "Cannot send message to yourself" }, { status: 400 })
    }

    // Verify both users exist
    const sender = db.getUserById(sender_id)
    const receiver = db.getUserById(receiver_id)

    if (!sender || !receiver) {
      return NextResponse.json({ message: "One or both users not found" }, { status: 404 })
    }

    // Create message
    const message = db.createMessage({
      sender_id,
      receiver_id,
      contenu,
      date_envoi: new Date().toISOString(),
    })

    return NextResponse.json(message, { status: 201 })
  } catch (error) {
    console.error("Send message error:", error)
    return NextResponse.json({ message: "Failed to send message" }, { status: 500 })
  }
}
