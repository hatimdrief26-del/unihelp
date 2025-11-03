/**
 * POPULATE DATABASE SCRIPT
 * LOCATION: /scripts/populate-database.ts
 *
 * RUN THIS TO POPULATE YOUR DATABASE WITH REAL DATA
 * Usage: npx ts-node scripts/populate-database.ts
 */

// Note: This would be run as a server script
// For now, we'll provide the data structure you need

const dataToPopulate = {
  users: [
    {
      nom: "Admin User",
      email: "admin@university.edu",
      password: "admin123",
      role: "admin",
    },
    {
      nom: "Alice Johnson",
      email: "alice@university.edu",
      password: "student123",
      role: "etudiant",
    },
    {
      nom: "Bob Smith",
      email: "bob@university.edu",
      password: "student123",
      role: "etudiant",
    },
    {
      nom: "Carol White",
      email: "carol@university.edu",
      password: "student123",
      role: "etudiant",
    },
    {
      nom: "David Brown",
      email: "david@university.edu",
      password: "student123",
      role: "etudiant",
    },
    {
      nom: "Emma Davis",
      email: "emma@university.edu",
      password: "student123",
      role: "etudiant",
    },
  ],
  announcements: [
    {
      titre: "Physics Tutoring Available",
      description:
        "I am offering physics tutoring for first and second-year students. I have 3 years of tutoring experience and have helped many students improve their grades. Available for 1-on-1 sessions or small groups. $15/hour. Contact me for a free consultation!",
      type: "offre",
      category: "Tutoring",
    },
    {
      titre: "Organic Chemistry Textbook - Excellent Condition",
      description:
        "Selling my Organic Chemistry textbook (8th edition). Excellent condition, barely used. Only has a few highlighted pages. Perfect for Spring semester. Asking $45. Pick up on campus or I can meet you somewhere convenient.",
      type: "offre",
      category: "Textbooks",
    },
    {
      titre: "Looking for Housing - Shared Apartment",
      description:
        "I am looking for shared housing for Spring and Summer semester. Prefer to be within 2 miles of campus. Budget is $400-500/month. I am a clean, quiet student and respect roommates. Non-smoker, no pets. Available immediately.",
      type: "demande",
      category: "Housing",
    },
    {
      titre: "Need Help with Python Programming",
      description:
        "I am struggling with my Python programming assignments. Looking for someone who can help me understand OOP concepts and data structures. I would appreciate tutoring 2-3 times a week for about 1-2 hours each session. Flexible on timing and location.",
      type: "demande",
      category: "Tech Help",
    },
    {
      titre: "Carpool - Commute Downtown Daily",
      description:
        "I am offering rides downtown every weekday. Leaving campus at 8:00 AM and returning at 5:30 PM. Can fit 2-3 more people. $3 per ride or $50/month. Safe driver, clean car. No smoking in the vehicle.",
      type: "offre",
      category: "Carpooling",
    },
    {
      titre: "Quick Essay and Document Printing",
      description:
        "Need multiple copies of my essay and supporting documents printed for my history class project. Approximately 20 pages total. Need it done by Friday afternoon.",
      type: "demande",
      category: "Printing",
    },
    {
      titre: "Used Laptop for Sale - Gaming Ready",
      description:
        "Selling my gaming laptop. RTX 2080, i7 processor, 16GB RAM, 512GB SSD. Good condition, works perfectly. Original box and charger included. Perfect for games and coursework. $600 OBO.",
      type: "offre",
      category: "Electronics",
    },
    {
      titre: "Looking for Study Group - Calculus 2",
      description:
        "Looking to form a study group for Calculus 2. We can meet 3-4 times a week at the library. I'm a good student and can help with concepts. Contact me if interested!",
      type: "demande",
      category: "Study Groups",
    },
  ],
}

console.log("Data structure for database population:")
console.log(JSON.stringify(dataToPopulate, null, 2))

// Export for use in other files
export default dataToPopulate
