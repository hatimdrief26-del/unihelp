"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { AuthGuard } from "@/components/auth-guard"
import { LogOut, Trash2, BarChart3 } from "lucide-react"
import type { User, Announcement } from "@/lib/types"

function AdminContent() {
  const router = useRouter()
  const [currentUser, setCurrentUser] = useState<User | null>(null)
  const [users, setUsers] = useState<User[]>([])
  const [announcements, setAnnouncements] = useState<Announcement[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<"overview" | "users" | "announcements">("overview")

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (userData) {
      const user = JSON.parse(userData)
      // Check if user is admin
      if (user.role !== "admin") {
        router.push("/dashboard")
        return
      }
      setCurrentUser(user)
      fetchData()
    }
  }, [router])

  const fetchData = async () => {
    try {
      const [usersRes, announcementsRes] = await Promise.all([fetch("/api/users"), fetch("/api/announcements")])

      if (usersRes.ok) {
        const usersData = await usersRes.json()
        setUsers(usersData)
      }

      if (announcementsRes.ok) {
        const announcementsData = await announcementsRes.json()
        setAnnouncements(announcementsData)
      }
    } catch (error) {
      console.error("Failed to fetch data:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteAnnouncement = async (id: string) => {
    if (confirm("Are you sure you want to delete this announcement?")) {
      try {
        const response = await fetch(`/api/announcements/${id}/delete`, {
          method: "DELETE",
        })

        if (response.ok) {
          setAnnouncements(announcements.filter((a) => a.id !== id))
        }
      } catch (error) {
        console.error("Failed to delete announcement:", error)
      }
    }
  }

  const handleLogout = () => {
    localStorage.removeItem("authToken")
    localStorage.removeItem("user")
    router.push("/")
  }

  const studentCount = users.filter((u) => u.role === "etudiant").length
  const offerCount = announcements.filter((a) => a.type === "offre").length
  const needCount = announcements.filter((a) => a.type === "demande").length

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted">
      {/* Header */}
      <header className="border-b bg-background/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold text-lg">
              A
            </div>
            <h1 className="text-2xl font-bold text-primary">Admin Dashboard</h1>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">Welcome, {currentUser?.nom}</span>
            <Button variant="ghost" size="icon" onClick={handleLogout} title="Logout">
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Tabs */}
        <div className="flex gap-2 mb-8 border-b">
          <button
            onClick={() => setActiveTab("overview")}
            className={`px-4 py-3 font-medium border-b-2 transition-colors ${
              activeTab === "overview"
                ? "border-primary text-primary"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            <div className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4" />
              Overview
            </div>
          </button>
          <button
            onClick={() => setActiveTab("users")}
            className={`px-4 py-3 font-medium border-b-2 transition-colors ${
              activeTab === "users"
                ? "border-primary text-primary"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            Users ({users.length})
          </button>
          <button
            onClick={() => setActiveTab("announcements")}
            className={`px-4 py-3 font-medium border-b-2 transition-colors ${
              activeTab === "announcements"
                ? "border-primary text-primary"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            Announcements ({announcements.length})
          </button>
        </div>

        {/* Overview Tab */}
        {activeTab === "overview" && (
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="p-6">
              <h3 className="text-muted-foreground text-sm font-medium mb-2">Total Students</h3>
              <p className="text-4xl font-bold text-primary">{studentCount}</p>
              <p className="text-xs text-muted-foreground mt-2">Active users on platform</p>
            </Card>

            <Card className="p-6">
              <h3 className="text-muted-foreground text-sm font-medium mb-2">Total Offers</h3>
              <p className="text-4xl font-bold text-secondary-foreground">{offerCount}</p>
              <p className="text-xs text-muted-foreground mt-2">Services and items offered</p>
            </Card>

            <Card className="p-6">
              <h3 className="text-muted-foreground text-sm font-medium mb-2">Total Needs</h3>
              <p className="text-4xl font-bold text-accent-foreground">{needCount}</p>
              <p className="text-xs text-muted-foreground mt-2">Requests from students</p>
            </Card>
          </div>
        )}

        {/* Users Tab */}
        {activeTab === "users" && (
          <div>
            <h2 className="text-2xl font-bold mb-4">User Management</h2>
            {loading ? (
              <Card className="p-8 text-center">
                <p className="text-muted-foreground">Loading users...</p>
              </Card>
            ) : users.length === 0 ? (
              <Card className="p-8 text-center">
                <p className="text-muted-foreground">No users found</p>
              </Card>
            ) : (
              <div className="grid gap-4">
                {users.map((user) => (
                  <Card key={user.id} className="p-6 hover:shadow-lg transition-shadow">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-semibold text-lg">{user.nom}</h3>
                        <p className="text-muted-foreground">{user.email}</p>
                        <div className="flex gap-2 mt-2">
                          <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold">
                            {user.role === "admin" ? "Administrator" : "Student"}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            Joined {new Date(user.date_inscription).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Announcements Tab */}
        {activeTab === "announcements" && (
          <div>
            <h2 className="text-2xl font-bold mb-4">Announcements Management</h2>
            {loading ? (
              <Card className="p-8 text-center">
                <p className="text-muted-foreground">Loading announcements...</p>
              </Card>
            ) : announcements.length === 0 ? (
              <Card className="p-8 text-center">
                <p className="text-muted-foreground">No announcements found</p>
              </Card>
            ) : (
              <div className="grid gap-4">
                {announcements.map((announcement) => (
                  <Card key={announcement.id} className="p-6 hover:shadow-lg transition-shadow">
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex-1">
                        <div className="flex gap-2 mb-2">
                          <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold">
                            {announcement.type === "offre" ? "Offer" : "Need"}
                          </span>
                          {announcement.category && (
                            <span className="inline-block px-3 py-1 rounded-full bg-secondary/10 text-secondary-foreground text-xs font-semibold">
                              {announcement.category}
                            </span>
                          )}
                        </div>
                        <h3 className="text-lg font-semibold">{announcement.titre}</h3>
                        <p className="text-muted-foreground text-sm line-clamp-2">{announcement.description}</p>
                      </div>
                      <div className="flex gap-2 ml-4">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDeleteAnnouncement(announcement.id)}
                          className="text-destructive hover:bg-destructive/10"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Posted by: <span className="font-medium">{announcement.user?.nom}</span> on{" "}
                      {new Date(announcement.date_pub).toLocaleDateString()}
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  )
}

export default function Admin() {
  return (
    <AuthGuard>
      <AdminContent />
    </AuthGuard>
  )
}
