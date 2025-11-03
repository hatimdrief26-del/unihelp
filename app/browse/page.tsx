"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ArrowLeft, Search } from "lucide-react"
import type { Announcement } from "@/lib/types"

export default function BrowsePage() {
  const [announcements, setAnnouncements] = useState<Announcement[]>([])
  const [filteredAnnouncements, setFilteredAnnouncements] = useState<Announcement[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("")
  const [filterType, setFilterType] = useState<"all" | "offre" | "demande">("all")

  useEffect(() => {
    fetchAnnouncements()
  }, [])

  const fetchAnnouncements = async () => {
    try {
      const response = await fetch("/api/announcements")
      if (response.ok) {
        const data = await response.json()
        setAnnouncements(data)
        setFilteredAnnouncements(data)
      }
    } catch (error) {
      console.error("Failed to fetch announcements:", error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    let filtered = announcements

    if (filterType !== "all") {
      filtered = filtered.filter((a) => a.type === filterType)
    }

    if (search.trim()) {
      const searchLower = search.toLowerCase()
      filtered = filtered.filter(
        (a) => a.titre.toLowerCase().includes(searchLower) || a.description.toLowerCase().includes(searchLower),
      )
    }

    setFilteredAnnouncements(filtered)
  }, [search, filterType, announcements])

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted">
      {/* Header */}
      <header className="border-b bg-background/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <Link href="/dashboard" className="inline-flex items-center gap-2 text-primary hover:text-primary/80 mb-4">
            <ArrowLeft className="w-4 h-4" />
            Back
          </Link>
          <h1 className="text-2xl font-bold">Browse Announcements</h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Search and Filters */}
        <Card className="p-6 mb-8">
          <div className="space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Search announcements..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10"
              />
            </div>

            <div className="flex gap-2 flex-wrap">
              <Button
                variant={filterType === "all" ? "default" : "outline"}
                onClick={() => setFilterType("all")}
                size="sm"
              >
                All
              </Button>
              <Button
                variant={filterType === "offre" ? "default" : "outline"}
                onClick={() => setFilterType("offre")}
                size="sm"
              >
                Offers
              </Button>
              <Button
                variant={filterType === "demande" ? "default" : "outline"}
                onClick={() => setFilterType("demande")}
                size="sm"
              >
                Needs
              </Button>
            </div>
          </div>
        </Card>

        {/* Announcements List */}
        {loading ? (
          <Card className="p-8 text-center">
            <p className="text-muted-foreground">Loading announcements...</p>
          </Card>
        ) : filteredAnnouncements.length === 0 ? (
          <Card className="p-8 text-center">
            <p className="text-muted-foreground mb-4">No announcements found</p>
            <Link href="/dashboard">
              <Button variant="outline">Go to Dashboard</Button>
            </Link>
          </Card>
        ) : (
          <div className="grid gap-4">
            {filteredAnnouncements.map((announcement) => (
              <Card key={announcement.id} className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex-1">
                    <div className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-2 mr-2">
                      {announcement.type === "offre" ? "Offer" : "Need"}
                    </div>
                    {announcement.category && (
                      <div className="inline-block px-3 py-1 rounded-full bg-secondary/10 text-secondary-foreground text-xs font-semibold mb-2">
                        {announcement.category}
                      </div>
                    )}
                    <h3 className="text-lg font-semibold mt-2">{announcement.titre}</h3>
                  </div>
                  <span className="text-xs text-muted-foreground whitespace-nowrap ml-4">
                    {new Date(announcement.date_pub).toLocaleDateString()}
                  </span>
                </div>

                <p className="text-muted-foreground mb-4">{announcement.description}</p>

                <div className="flex justify-between items-center">
                  <div className="text-sm text-muted-foreground">
                    Posted by: <span className="font-medium">{announcement.user?.nom}</span>
                  </div>
                  <div className="flex gap-2">
                    <Link href={`/announcements/${announcement.id}`}>
                      <Button size="sm">View Details</Button>
                    </Link>
                    <Link href={`/messages?recipient=${announcement.user_id}`}>
                      <Button size="sm" variant="outline">
                        Message
                      </Button>
                    </Link>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
