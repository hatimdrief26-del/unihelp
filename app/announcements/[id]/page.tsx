"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowLeft, MessageSquare, User } from "lucide-react"
import type { Announcement } from "@/lib/types"

export default function AnnouncementPage({ params }: { params: { id: string } }) {
  const [announcement, setAnnouncement] = useState<Announcement | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchAnnouncement()
  }, [])

  const fetchAnnouncement = async () => {
    try {
      const announcements = await (await fetch("/api/announcements")).json()
      const found = announcements.find((a: Announcement) => a.id === params.id)
      setAnnouncement(found || null)
    } catch (error) {
      console.error("Failed to fetch announcement:", error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-background to-muted">
        <header className="border-b bg-background/80 backdrop-blur-sm">
          <div className="container mx-auto px-4 py-4">
            <Link href="/browse" className="inline-flex items-center gap-2 text-primary hover:text-primary/80">
              <ArrowLeft className="w-4 h-4" />
              Back
            </Link>
          </div>
        </header>
        <div className="container mx-auto px-4 py-8 text-center">
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  if (!announcement) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-background to-muted">
        <header className="border-b bg-background/80 backdrop-blur-sm">
          <div className="container mx-auto px-4 py-4">
            <Link href="/browse" className="inline-flex items-center gap-2 text-primary hover:text-primary/80">
              <ArrowLeft className="w-4 h-4" />
              Back
            </Link>
          </div>
        </header>
        <div className="container mx-auto px-4 py-8">
          <Card className="p-8 text-center">
            <p className="text-muted-foreground mb-4">Announcement not found</p>
            <Link href="/browse">
              <Button variant="outline">Browse All</Button>
            </Link>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted">
      {/* Header */}
      <header className="border-b bg-background/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <Link href="/browse" className="inline-flex items-center gap-2 text-primary hover:text-primary/80">
            <ArrowLeft className="w-4 h-4" />
            Back
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 max-w-3xl">
        <Card className="p-8">
          {/* Header */}
          <div className="mb-6">
            <div className="flex gap-3 mb-4">
              <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold">
                {announcement.type === "offre" ? "Offer" : "Need"}
              </span>
              {announcement.category && (
                <span className="inline-block px-4 py-2 rounded-full bg-secondary/10 text-secondary-foreground text-sm font-semibold">
                  {announcement.category}
                </span>
              )}
            </div>
            <h1 className="text-4xl font-bold mb-2">{announcement.titre}</h1>
            <p className="text-muted-foreground">
              Posted on{" "}
              {new Date(announcement.date_pub).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
          </div>

          {/* Description */}
          <div className="mb-8 pb-8 border-b">
            <h2 className="text-lg font-semibold mb-3">Details</h2>
            <p className="text-foreground whitespace-pre-wrap leading-relaxed">{announcement.description}</p>
          </div>

          {/* Author */}
          <div className="bg-muted p-6 rounded-lg mb-8">
            <h2 className="text-lg font-semibold mb-4">About the Poster</h2>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                <User className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-foreground">{announcement.user?.nom}</p>
                <p className="text-sm text-muted-foreground">{announcement.user?.email}</p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <Link href={`/messages?recipient=${announcement.user_id}`} className="flex-1">
              <Button className="w-full" size="lg">
                <MessageSquare className="w-4 h-4 mr-2" />
                Contact Poster
              </Button>
            </Link>
            <Link href="/browse">
              <Button variant="outline" size="lg">
                Browse More
              </Button>
            </Link>
          </div>
        </Card>
      </main>
    </div>
  )
}
