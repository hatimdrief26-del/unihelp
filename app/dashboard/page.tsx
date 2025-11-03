"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { AuthGuard } from "@/components/auth-guard"
import { LogOut, Plus, MessageSquare, Home } from "lucide-react"
import type { Announcement } from "@/lib/types"

function DashboardContent() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [announcements, setAnnouncements] = useState<Announcement[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (userData) {
      setUser(JSON.parse(userData))
      fetchUserAnnouncements()
    }
  }, [])

  const fetchUserAnnouncements = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user") || "{}")
      const response = await fetch("/api/announcements")
      if (response.ok) {
        const allData = await response.json()
        // Filter to current user's announcements
        const userAnnouncements = allData.filter((a: any) => a.user_id === user.id)
        setAnnouncements(userAnnouncements)
      }
    } catch (error) {
      console.error("Failed to fetch announcements:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem("authToken")
    localStorage.removeItem("user")
    router.push("/")
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted">
      {/* Header */}
      <header className="border-b bg-background/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold text-lg">
              U
            </div>
            <h1 className="text-2xl font-bold text-primary">UniHelp</h1>
          </div>
          <nav className="flex gap-4 items-center">
            <Link href="/browse">
              <Button variant="ghost">Browse</Button>
            </Link>
            <Link href="/messages">
              <Button variant="ghost" size="icon">
                <MessageSquare className="w-4 h-4" />
              </Button>
            </Link>
            <Button variant="ghost" size="icon" onClick={handleLogout} title="Logout">
              <LogOut className="w-4 h-4" />
            </Button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2">Welcome, {user?.nom}!</h2>
          <p className="text-muted-foreground">Manage your announcements and connect with other students</p>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <Link href="/publish">
            <Card className="p-6 hover:bg-accent hover:text-accent-foreground cursor-pointer transition-all h-full flex flex-col items-center justify-center text-center">
              <Plus className="w-8 h-8 mb-2" />
              <h3 className="font-semibold">Post an Offer or Need</h3>
              <p className="text-sm text-muted-foreground mt-1">Share what you have or what you need</p>
            </Card>
          </Link>

          <Link href="/browse">
            <Card className="p-6 hover:bg-secondary hover:text-secondary-foreground cursor-pointer transition-all h-full flex flex-col items-center justify-center text-center">
              <Home className="w-8 h-8 mb-2" />
              <h3 className="font-semibold">Browse Listings</h3>
              <p className="text-sm text-muted-foreground mt-1">Discover offers and needs from students</p>
            </Card>
          </Link>

          <Link href="/messages">
            <Card className="p-6 hover:bg-primary hover:text-primary-foreground cursor-pointer transition-all h-full flex flex-col items-center justify-center text-center">
              <MessageSquare className="w-8 h-8 mb-2" />
              <h3 className="font-semibold">Messages</h3>
              <p className="text-sm text-muted-foreground mt-1">Chat with other students</p>
            </Card>
          </Link>
        </div>

        {/* Your Announcements */}
        <div>
          <h3 className="text-2xl font-bold mb-4">Your Announcements</h3>
          {loading ? (
            <Card className="p-8 text-center">
              <p className="text-muted-foreground">Loading...</p>
            </Card>
          ) : announcements.length === 0 ? (
            <Card className="p-8 text-center">
              <p className="text-muted-foreground mb-4">You haven't posted any announcements yet</p>
              <Link href="/publish">
                <Button>Post Your First Announcement</Button>
              </Link>
            </Card>
          ) : (
            <div className="grid gap-4">
              {announcements.map((announcement) => (
                <Card key={announcement.id} className="p-6 hover:shadow-lg transition-shadow">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <div className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-2">
                        {announcement.type === "offre" ? "Offer" : "Need"}
                      </div>
                      <h4 className="text-lg font-semibold">{announcement.titre}</h4>
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {new Date(announcement.date_pub).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-muted-foreground mb-4 line-clamp-2">{announcement.description}</p>
                  <div className="flex gap-2">
                    <Link href={`/announcements/${announcement.id}`}>
                      <Button size="sm" variant="outline">
                        View
                      </Button>
                    </Link>
                    <Link href={`/announcements/${announcement.id}/edit`}>
                      <Button size="sm" variant="outline">
                        Edit
                      </Button>
                    </Link>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

export default function Dashboard() {
  return (
    <AuthGuard>
      <DashboardContent />
    </AuthGuard>
  )
}
