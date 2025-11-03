import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"
import { verifyPassword, generateToken, generateTwoFACode } from "@/lib/auth"

// Store temporary 2FA codes (in production, use Redis or database)
const twoFACodes: Map<string, { code: string; expiresAt: number }> = new Map()

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()

    console.log("[v0] Login attempt for email:", email)

    // Validation
    if (!email || !password) {
      console.log("[v0] Validation failed: missing email or password")
      return NextResponse.json({ message: "Email and password are required" }, { status: 400 })
    }

    // Find user
    const user = db.getUserByEmail(email)
    console.log("[v0] User found:", user ? "yes" : "no", "- Available users:", db.getAllUsers().length)

    if (!user) {
      console.log("[v0] User not found for email:", email)
      return NextResponse.json({ message: "Invalid email or password" }, { status: 401 })
    }

    // Verify password
    const passwordMatch = verifyPassword(password, user.password_hash)
    console.log("[v0] Password verification:", passwordMatch ? "passed" : "failed")

    if (!passwordMatch) {
      return NextResponse.json({ message: "Invalid email or password" }, { status: 401 })
    }

    // Check if 2FA is enabled
    if (user.two_fa_enabled) {
      // Generate and store 2FA code
      const code = generateTwoFACode()
      const twoFAToken = Buffer.from(`${user.id}:${Date.now()}`).toString("base64")

      twoFACodes.set(twoFAToken, {
        code,
        expiresAt: Date.now() + 5 * 60 * 1000, // 5 minutes
      })

      console.log("[v0] 2FA Code for testing:", code)

      return NextResponse.json(
        {
          twoFARequired: true,
          twoFAToken,
          message: "2FA code sent (for testing: check console)",
        },
        { status: 200 },
      )
    }

    // Direct login without 2FA
    const token = generateToken(user.id)

    console.log("[v0] Login successful for user:", user.email)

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
    console.error("[v0] Login error:", error)
    return NextResponse.json({ message: "Login failed", error: String(error) }, { status: 500 })
  }
}
