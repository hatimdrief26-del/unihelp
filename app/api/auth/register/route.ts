import { type NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/db"
import { hashPassword, generateToken } from "@/lib/auth"

export async function POST(request: NextRequest) {
  try {
    let body
    try {
      body = await request.json()
    } catch (e) {
      console.error("[v0] JSON parsing error:", e)
      return NextResponse.json({ message: "Invalid JSON in request body" }, { status: 400 })
    }

    const { nom, prenom, cne, cni, filiere, adresse, email, password } = body

    // Validation
    if (!nom || !prenom || !cne || !cni || !filiere || !adresse || !email || !password) {
      return NextResponse.json({ message: "All fields are required" }, { status: 400 })
    }

    let existingByCne
    try {
      existingByCne = await prisma.student.findUnique({
        where: { cne },
      })
    } catch (error) {
      console.error("[v0] Database error checking CNE:", error)
      return NextResponse.json({ message: "Database connection error" }, { status: 503 })
    }

    if (existingByCne) {
      return NextResponse.json({ message: "CNE already registered" }, { status: 409 })
    }

    let existingByEmail
    try {
      existingByEmail = await prisma.student.findUnique({
        where: { email },
      })
    } catch (error) {
      console.error("[v0] Database error checking email:", error)
      return NextResponse.json({ message: "Database connection error" }, { status: 503 })
    }

    if (existingByEmail) {
      return NextResponse.json({ message: "Email already registered" }, { status: 409 })
    }

    let existingByCni
    try {
      existingByCni = await prisma.student.findFirst({
        where: { cni },
      })
    } catch (error) {
      console.error("[v0] Database error checking CNI:", error)
      return NextResponse.json({ message: "Database connection error" }, { status: 503 })
    }

    if (existingByCni) {
      return NextResponse.json({ message: "CNI already registered" }, { status: 409 })
    }

    let student
    try {
      const passwordHash = hashPassword(password)
      student = await prisma.student.create({
        data: {
          cne,
          nom,
          prenom,
          email,
          cni,
          filiere,
          adresse,
          passwordHash,
          role: "etudiant",
          dateInscription: new Date(),
        },
      })
    } catch (error) {
      console.error("[v0] Student creation error:", error)
      return NextResponse.json({ message: "Failed to create student account" }, { status: 500 })
    }

    const token = generateToken(student.cne)

    return NextResponse.json(
      {
        token,
        user: {
          cne: student.cne,
          nom: student.nom,
          prenom: student.prenom,
          email: student.email,
          filiere: student.filiere,
          role: student.role,
        },
      },
      { status: 201 },
    )
  } catch (error) {
    console.error("[v0] Unexpected registration error:", error)
    return NextResponse.json({ message: "Internal server error" }, { status: 500 })
  }
}
