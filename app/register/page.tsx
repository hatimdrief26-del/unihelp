"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ArrowLeft } from "lucide-react"

export default function RegisterPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    cne: "",
    cni: "",
    filiere: "",
    adresse: "",
    email: "",
    password: "",
    passwordConfirm: "",
  })
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    // Validation
    if (!formData.nom.trim()) {
      setError("Last name is required")
      setLoading(false)
      return
    }

    if (!formData.prenom.trim()) {
      setError("First name is required")
      setLoading(false)
      return
    }

    if (!formData.cne.trim()) {
      setError("CNE is required")
      setLoading(false)
      return
    }

    if (!formData.cni.trim()) {
      setError("CNI is required")
      setLoading(false)
      return
    }

    if (!formData.filiere.trim()) {
      setError("Field of study is required")
      setLoading(false)
      return
    }

    if (!formData.adresse.trim()) {
      setError("Address is required")
      setLoading(false)
      return
    }

    if (!formData.email.includes("@")) {
      setError("Valid email is required")
      setLoading(false)
      return
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters")
      setLoading(false)
      return
    }

    if (formData.password !== formData.passwordConfirm) {
      setError("Passwords do not match")
      setLoading(false)
      return
    }

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nom: formData.nom,
          prenom: formData.prenom,
          cne: formData.cne,
          cni: formData.cni,
          filiere: formData.filiere,
          adresse: formData.adresse,
          email: formData.email,
          password: formData.password,
        }),
      })

      const contentType = response.headers.get("content-type")
      if (!contentType || !contentType.includes("application/json")) {
        console.error("[v0] Unexpected response type:", contentType)
        setError("Server error - invalid response format")
        setLoading(false)
        return
      }

      const data = await response.json()

      if (!response.ok) {
        setError(data.message || "Registration failed")
        setLoading(false)
        return
      }

      // Store auth token
      localStorage.setItem("authToken", data.token)
      localStorage.setItem("user", JSON.stringify(data.user))

      router.push("/dashboard")
    } catch (err) {
      console.error("[v0] Registration error:", err)
      setError(err instanceof Error ? err.message : "An error occurred. Please try again.")
      setLoading(false)
    }
  }

  // ... rest of JSX remains the same ...
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted">
      {/* Header */}
      <header className="border-b bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <Link href="/" className="inline-flex items-center gap-2 text-primary hover:text-primary/80">
            <ArrowLeft className="w-4 h-4" />
            Back
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12 flex items-center justify-center">
        <Card className="w-full max-w-2xl p-8">
          <div className="text-center mb-8">
            <div className="w-12 h-12 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold text-xl mx-auto mb-4">
              U
            </div>
            <h1 className="text-2xl font-bold">Join UniHelp</h1>
            <p className="text-muted-foreground mt-2">Create your student account</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="bg-destructive/10 border border-destructive/20 text-destructive p-3 rounded-lg text-sm">
                {error}
              </div>
            )}

            {/* Row 1: Last Name and First Name */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Last Name</label>
                <Input
                  type="text"
                  name="nom"
                  placeholder="Your last name"
                  value={formData.nom}
                  onChange={handleChange}
                  required
                  disabled={loading}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">First Name</label>
                <Input
                  type="text"
                  name="prenom"
                  placeholder="Your first name"
                  value={formData.prenom}
                  onChange={handleChange}
                  required
                  disabled={loading}
                />
              </div>
            </div>

            {/* Row 2: CNE and CNI */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">CNE (Primary Key)</label>
                <Input
                  type="text"
                  name="cne"
                  placeholder="Your CNE number"
                  value={formData.cne}
                  onChange={handleChange}
                  required
                  disabled={loading}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">CNI</label>
                <Input
                  type="text"
                  name="cni"
                  placeholder="Your national ID"
                  value={formData.cni}
                  onChange={handleChange}
                  required
                  disabled={loading}
                />
              </div>
            </div>

            {/* Row 3: Field of Study */}
            <div>
              <label className="block text-sm font-medium mb-2">Field of Study</label>
              <Input
                type="text"
                name="filiere"
                placeholder="Your field of study (e.g., Computer Science, Engineering)"
                value={formData.filiere}
                onChange={handleChange}
                required
                disabled={loading}
              />
            </div>

            {/* Row 4: Address */}
            <div>
              <label className="block text-sm font-medium mb-2">Address</label>
              <Input
                type="text"
                name="adresse"
                placeholder="Your residential address"
                value={formData.adresse}
                onChange={handleChange}
                required
                disabled={loading}
              />
            </div>

            {/* Row 5: Email */}
            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <Input
                type="email"
                name="email"
                placeholder="you@university.edu"
                value={formData.email}
                onChange={handleChange}
                required
                disabled={loading}
              />
            </div>

            {/* Row 6: Password and Confirm Password */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Password</label>
                <Input
                  type="password"
                  name="password"
                  placeholder="At least 6 characters"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  disabled={loading}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Confirm Password</label>
                <Input
                  type="password"
                  name="passwordConfirm"
                  placeholder="Confirm password"
                  value={formData.passwordConfirm}
                  onChange={handleChange}
                  required
                  disabled={loading}
                />
              </div>
            </div>

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Creating account..." : "Create Account"}
            </Button>
          </form>

          <div className="text-center mt-6">
            <p className="text-muted-foreground text-sm">
              Already have an account?{" "}
              <Link href="/login" className="text-primary hover:underline font-medium">
                Login
              </Link>
            </p>
          </div>
        </Card>
      </main>
    </div>
  )
}
