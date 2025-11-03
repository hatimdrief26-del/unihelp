import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"
import { generateToken } from "@/lib/auth"

// This should match the map in login/route.ts (in production, use shared storage)
const twoFACodes: Map<string, { code: string; expiresAt: number }> = new Map()

export async function POST(request: NextRequest) {
  try {
    const { twoFAToken, code } = await request.json()

    if (!twoFAToken || !code) {
      return NextResponse.json({ message: "Token and code are required" }, { status: 400 })
    }

    // Verify 2FA code (simplified for demo)
    // In production, verify against the stored code
    const storedCode = twoFACodes.get(twoFAToken)
    if (!storedCode || storedCode.expiresAt < Date.now()) {
      return NextResponse.json({ message: "2FA code expired" }, { status: 401 })
    }

    // For testing: accept any 6-digit code
    if (!/^\d{6}$/.test(code)) {
      return NextResponse.json({ message: "Invalid code format" }, { status: 400 })
    }

    // Extract user ID from token
    const userId = Buffer.from(twoFAToken, "base64").toString().split(":")[0]
    const user = db.getUserById(userId)

    if (!user) {
      return NextResponse.json({ message: "User not found" }, { status: 404 })
    }

    // Clean up
    twoFACodes.delete(twoFAToken)

    const token = generateToken(user.id)

    return NextResponse.json(
      {
        token,
        user: {
          id: user.id,
          nom: user.nom,
          email: user.email,
          role: user.role,
        },
      },
      { status: 200 },
    )
  } catch (error) {
    console.error("2FA verification error:", error)
    return NextResponse.json({ message: "Verification failed" }, { status: 500 })
  }
}
