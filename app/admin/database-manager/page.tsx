"use client"

import { useState, useEffect } from "react"

export default function DatabaseManagerPage() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalAnnouncements: 0,
    offres: 0,
    demandes: 0,
  })
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState("")

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      const response = await fetch("/api/admin/database-stats")
      const data = await response.json()
      setStats(data)
    } catch (error) {
      console.error("Error fetching stats:", error)
    } finally {
      setLoading(false)
    }
  }

  const handlePopulateDatabase = async () => {
    setLoading(true)
    setMessage("Populating database...")

    try {
      const populationData = {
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
        ],
        announcements: [
          {
            titre: "Physics Tutoring Available",
            description: "Offering physics tutoring services...",
            type: "offre",
            category: "Tutoring",
          },
          {
            titre: "Looking for Housing",
            description: "Need shared apartment near campus...",
            type: "demande",
            category: "Housing",
          },
        ],
      }

      const response = await fetch("/api/admin/populate-db", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(populationData),
      })

      const result = await response.json()
      setMessage(`Success! ${JSON.stringify(result.stats)}`)
      await fetchStats()
    } catch (error) {
      setMessage(`Error: ${String(error)}`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Database Manager</h1>

      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="border p-4 rounded-lg">
          <p className="text-sm text-muted-foreground">Total Users</p>
          <p className="text-2xl font-bold">{stats.totalUsers}</p>
        </div>
        <div className="border p-4 rounded-lg">
          <p className="text-sm text-muted-foreground">Total Announcements</p>
          <p className="text-2xl font-bold">{stats.totalAnnouncements}</p>
        </div>
        <div className="border p-4 rounded-lg">
          <p className="text-sm text-muted-foreground">Offers (Offres)</p>
          <p className="text-2xl font-bold">{stats.offres}</p>
        </div>
        <div className="border p-4 rounded-lg">
          <p className="text-sm text-muted-foreground">Requests (Demandes)</p>
          <p className="text-2xl font-bold">{stats.demandes}</p>
        </div>
      </div>

      <div className="space-y-4">
        <button
          onClick={handlePopulateDatabase}
          disabled={loading}
          className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 disabled:opacity-50"
        >
          {loading ? "Loading..." : "Populate with Sample Data"}
        </button>

        {message && <div className="p-4 bg-secondary/20 rounded-lg">{message}</div>}
      </div>

      <div className="mt-8 p-4 bg-secondary/10 rounded-lg">
        <h2 className="font-bold mb-4">📚 Database Management Guide</h2>
        <ul className="space-y-2 text-sm">
          <li>✓ Use the button above to populate with sample data</li>
          <li>✓ Database is stored in memory (lib/db.ts)</li>
          <li>✓ To export data: Open browser console and run: db.getAllUsers()</li>
          <li>✓ To modify schema: Edit lib/db.ts directly</li>
          <li>✓ For persistent storage: Replace with Neon PostgreSQL</li>
        </ul>
      </div>
    </div>
  )
}
