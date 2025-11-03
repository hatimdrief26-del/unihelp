import { db } from "./db"
import { hashPassword } from "./auth"

let initialized = false

export function ensureDataInitialized() {
  // Skip if already initialized or in browser
  if (initialized) {
    return
  }

  // Only initialize on server
  if (typeof window !== "undefined") {
    return
  }

  if (db.getAllUsers().length > 0) {
    initialized = true
    return
  }

  try {
    // Create admin user
    const admin = db.createUser({
      nom: "Admin User",
      email: "admin@university.edu",
      password_hash: hashPassword("admin123"),
      role: "admin",
      date_inscription: new Date().toISOString(),
    })

    // Create sample students
    const student1 = db.createUser({
      nom: "Alice Johnson",
      email: "alice@university.edu",
      password_hash: hashPassword("student123"),
      role: "etudiant",
      date_inscription: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    })

    const student2 = db.createUser({
      nom: "Bob Smith",
      email: "bob@university.edu",
      password_hash: hashPassword("student123"),
      role: "etudiant",
      date_inscription: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    })

    const student3 = db.createUser({
      nom: "Carol White",
      email: "carol@university.edu",
      password_hash: hashPassword("student123"),
      role: "etudiant",
      date_inscription: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    })

    // Create sample announcements
    db.createAnnouncement({
      user_id: student1.id,
      titre: "Physics Tutoring Available",
      description:
        "I am offering physics tutoring for first and second-year students. I have 3 years of tutoring experience and have helped many students improve their grades. Available for 1-on-1 sessions or small groups. $15/hour. Contact me for a free consultation!",
      type: "offre",
      category: "Tutoring",
      date_pub: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      status: "active",
    })

    db.createAnnouncement({
      user_id: student2.id,
      titre: "Organic Chemistry Textbook - Excellent Condition",
      description:
        "Selling my Organic Chemistry textbook (8th edition). Excellent condition, barely used. Only has a few highlighted pages. Perfect for Spring semester. Asking $45. Pick up on campus or I can meet you somewhere convenient.",
      type: "offre",
      category: "Textbooks",
      date_pub: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
      status: "active",
    })

    db.createAnnouncement({
      user_id: student3.id,
      titre: "Looking for Housing - Shared Apartment",
      description:
        "I am looking for shared housing for Spring and Summer semester. Prefer to be within 2 miles of campus. Budget is $400-500/month. I am a clean, quiet student and respect roommates. Non-smoker, no pets. Available immediately.",
      type: "demande",
      category: "Housing",
      date_pub: new Date().toISOString(),
      status: "active",
    })

    db.createAnnouncement({
      user_id: student1.id,
      titre: "Need Help with Python Programming",
      description:
        "I am struggling with my Python programming assignments. Looking for someone who can help me understand OOP concepts and data structures. I would appreciate tutoring 2-3 times a week for about 1-2 hours each session. Flexible on timing and location.",
      type: "demande",
      category: "Tech Help",
      date_pub: new Date().toISOString(),
      status: "active",
    })

    db.createAnnouncement({
      user_id: student2.id,
      titre: "Carpool - Commute Downtown Daily",
      description:
        "I am offering rides downtown every weekday. Leaving campus at 8:00 AM and returning at 5:30 PM. Can fit 2-3 more people. $3 per ride or $50/month. Safe driver, clean car. No smoking in the vehicle.",
      type: "offre",
      category: "Carpooling",
      date_pub: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
      status: "active",
    })

    db.createAnnouncement({
      user_id: student3.id,
      titre: "Quick Essay and Document Printing",
      description:
        "Need multiple copies of my essay and supporting documents printed for my history class project. Approximately 20 pages total. Need it done by Friday afternoon.",
      type: "demande",
      category: "Printing",
      date_pub: new Date().toISOString(),
      status: "active",
    })

    initialized = true
    console.log("[v0] Sample data initialized successfully")
  } catch (error) {
    console.error("[v0] Data initialization error:", error)
  }
}
