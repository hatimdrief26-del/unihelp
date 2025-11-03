"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { AuthGuard } from "@/components/auth-guard"
import { ArrowLeft } from "lucide-react"

const CATEGORIES = [
  "Tutoring",
  "Textbooks",
  "Housing",
  "Carpooling",
  "Printing",
  "Tech Help",
  "Study Groups",
  "Services",
  "Equipment",
  "Other",
]

function PublishContent() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    titre: "",
    description: "",
    type: "offre" as "offre" | "demande",
    category: "Other",
  })
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    // Validation
    if (!formData.titre.trim()) {
      setError("Title is required")
      setLoading(false)
      return
    }

    if (!formData.description.trim()) {
      setError("Description is required")
      setLoading(false)
      return
    }

    if (formData.titre.length < 5) {
      setError("Title must be at least 5 characters")
      setLoading(false)
      return
    }

    if (formData.description.length < 20) {
      setError("Description must be at least 20 characters")
      setLoading(false)
      return
    }

    try {
      const user = JSON.parse(localStorage.getItem("user") || "{}")

      const response = await fetch("/api/announcements/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id: user.id,
          titre: formData.titre,
          description: formData.description,
          type: formData.type,
          category: formData.category,
        }),
      })

      if (!response.ok) {
        const data = await response.json()
        setError(data.message || "Failed to create announcement")
        setLoading(false)
        return
      }

      router.push("/dashboard")
    } catch (err) {
      setError("An error occurred. Please try again.")
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted">
      {/* Header */}
      <header className="border-b bg-background/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <Link href="/dashboard" className="inline-flex items-center gap-2 text-primary hover:text-primary/80 mb-4">
            <ArrowLeft className="w-4 h-4" />
            Back
          </Link>
          <h1 className="text-2xl font-bold">Post an Announcement</h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 max-w-2xl">
        <Card className="p-8">
          <p className="text-muted-foreground mb-6">
            Share your offer or let others know what you need. Be clear and detailed so other students can understand
            exactly what you're offering or seeking.
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="bg-destructive/10 border border-destructive/20 text-destructive p-4 rounded-lg text-sm">
                {error}
              </div>
            )}

            {/* Type Selection */}
            <div>
              <label className="block text-sm font-bold mb-3">What would you like to do?</label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setFormData((prev) => ({ ...prev, type: "offre" }))}
                  className={`p-4 border-2 rounded-lg transition-all ${
                    formData.type === "offre" ? "border-primary bg-primary/10" : "border-border hover:border-primary/50"
                  }`}
                >
                  <div className="font-semibold text-lg">Post an Offer</div>
                  <p className="text-sm text-muted-foreground">Share a skill or item you have</p>
                </button>

                <button
                  type="button"
                  onClick={() => setFormData((prev) => ({ ...prev, type: "demande" }))}
                  className={`p-4 border-2 rounded-lg transition-all ${
                    formData.type === "demande" ? "border-accent bg-accent/10" : "border-border hover:border-accent/50"
                  }`}
                >
                  <div className="font-semibold text-lg">Post a Need</div>
                  <p className="text-sm text-muted-foreground">Ask for something you need</p>
                </button>
              </div>
            </div>

            {/* Category */}
            <div>
              <label className="block text-sm font-medium mb-2">Category</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-ring"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            {/* Title */}
            <div>
              <label className="block text-sm font-medium mb-2">Title *</label>
              <Input
                type="text"
                name="titre"
                placeholder={
                  formData.type === "offre"
                    ? "e.g., Physics Tutoring Available"
                    : "e.g., Looking for Organic Chemistry Notes"
                }
                value={formData.titre}
                onChange={handleChange}
                required
                disabled={loading}
              />
              <p className="text-xs text-muted-foreground mt-1">{formData.titre.length} / 150 characters</p>
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium mb-2">Description *</label>
              <textarea
                name="description"
                placeholder={
                  formData.type === "offre"
                    ? "Describe what you're offering, your qualifications, rates, availability, etc."
                    : "Describe what you need, why you need it, your budget if applicable, timeline, etc."
                }
                value={formData.description}
                onChange={handleChange}
                required
                disabled={loading}
                rows={6}
                className="w-full px-4 py-2 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-ring resize-none"
              />
              <p className="text-xs text-muted-foreground mt-1">{formData.description.length} / 2000 characters</p>
            </div>

            {/* Submit Button */}
            <div className="flex gap-3 pt-4">
              <Button type="submit" className="flex-1" disabled={loading}>
                {loading ? "Publishing..." : "Publish Announcement"}
              </Button>
              <Link href="/dashboard" className="flex-1">
                <Button variant="outline" className="w-full bg-transparent">
                  Cancel
                </Button>
              </Link>
            </div>
          </form>
        </Card>
      </main>
    </div>
  )
}

export default function Publish() {
  return (
    <AuthGuard>
      <PublishContent />
    </AuthGuard>
  )
}
