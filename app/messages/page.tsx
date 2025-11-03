"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { AuthGuard } from "@/components/auth-guard"
import { ArrowLeft, Send, User } from "lucide-react"
import type { Message, User as UserType } from "@/lib/types"

function MessagesContent() {
  const searchParams = useSearchParams()
  const recipientId = searchParams.get("recipient")

  const [currentUser, setCurrentUser] = useState<UserType | null>(null)
  const [conversations, setConversations] = useState<Map<string, Message[]>>(new Map())
  const [selectedConversation, setSelectedConversation] = useState<string | null>(recipientId)
  const [messageInput, setMessageInput] = useState("")
  const [allUsers, setAllUsers] = useState<Map<string, UserType>>(new Map())
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (userData) {
      setCurrentUser(JSON.parse(userData))
      fetchMessages()
      fetchAllUsers()
    }
  }, [])

  const fetchMessages = async () => {
    try {
      const response = await fetch("/api/messages")
      if (response.ok) {
        const messages = await response.json()
        // Group messages by conversation partner
        const grouped = new Map<string, Message[]>()
        messages.forEach((msg: Message) => {
          const partnerId = msg.sender_id === currentUser?.id ? msg.receiver_id : msg.sender_id
          if (!grouped.has(partnerId)) {
            grouped.set(partnerId, [])
          }
          grouped.get(partnerId)!.push(msg)
        })
        setConversations(grouped)
      }
    } catch (error) {
      console.error("Failed to fetch messages:", error)
    } finally {
      setLoading(false)
    }
  }

  const fetchAllUsers = async () => {
    try {
      const response = await fetch("/api/users")
      if (response.ok) {
        const users = await response.json()
        const userMap = new Map<string, UserType>()
        users.forEach((u: UserType) => {
          userMap.set(u.id, u)
        })
        setAllUsers(userMap)
      }
    } catch (error) {
      console.error("Failed to fetch users:", error)
    }
  }

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!messageInput.trim() || !selectedConversation || !currentUser) return

    try {
      const response = await fetch("/api/messages/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sender_id: currentUser.id,
          receiver_id: selectedConversation,
          contenu: messageInput.trim(),
        }),
      })

      if (response.ok) {
        setMessageInput("")
        fetchMessages()
      }
    } catch (error) {
      console.error("Failed to send message:", error)
    }
  }

  const currentConversationMessages = selectedConversation ? conversations.get(selectedConversation) || [] : []

  const recipientUser = selectedConversation ? allUsers.get(selectedConversation) : null

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted flex flex-col">
      {/* Header */}
      <header className="border-b bg-background/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <Link href="/dashboard" className="inline-flex items-center gap-2 text-primary hover:text-primary/80">
            <ArrowLeft className="w-4 h-4" />
            Back
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-4 py-8 flex gap-4 max-h-[calc(100vh-100px)] overflow-hidden">
        {/* Conversations List */}
        <div className="w-full md:w-64 flex-shrink-0 bg-background rounded-lg border flex flex-col">
          <div className="p-4 border-b">
            <h2 className="font-semibold text-sm">Conversations</h2>
          </div>

          {loading ? (
            <div className="p-4 text-center text-muted-foreground text-sm">Loading...</div>
          ) : conversations.size === 0 ? (
            <div className="p-4 text-center text-muted-foreground text-sm">No conversations yet</div>
          ) : (
            <div className="flex-1 overflow-y-auto">
              {Array.from(conversations.entries()).map(([userId, messages]) => {
                const user = allUsers.get(userId)
                const lastMessage = messages[messages.length - 1]
                const isSelected = userId === selectedConversation

                return (
                  <button
                    key={userId}
                    onClick={() => setSelectedConversation(userId)}
                    className={`w-full p-4 border-b text-left transition-colors hover:bg-muted ${
                      isSelected ? "bg-primary/10" : ""
                    }`}
                  >
                    <p className="font-medium text-sm truncate">{user?.nom}</p>
                    <p className="text-xs text-muted-foreground truncate">{lastMessage?.contenu}</p>
                  </button>
                )
              })}
            </div>
          )}
        </div>

        {/* Chat Area */}
        {selectedConversation && recipientUser ? (
          <div className="flex-1 flex flex-col bg-background rounded-lg border">
            {/* Chat Header */}
            <div className="p-4 border-b flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                <User className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="font-semibold">{recipientUser.nom}</p>
                <p className="text-xs text-muted-foreground">{recipientUser.email}</p>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {currentConversationMessages.length === 0 ? (
                <div className="flex items-center justify-center h-full">
                  <p className="text-muted-foreground text-sm">No messages yet. Start the conversation!</p>
                </div>
              ) : (
                currentConversationMessages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.sender_id === currentUser?.id ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-xs px-4 py-2 rounded-lg ${
                        message.sender_id === currentUser?.id
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-foreground"
                      }`}
                    >
                      <p className="text-sm">{message.contenu}</p>
                      <p className="text-xs opacity-70 mt-1">
                        {new Date(message.date_envoi).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Message Input */}
            <form onSubmit={handleSendMessage} className="p-4 border-t flex gap-2">
              <Input
                placeholder="Type a message..."
                value={messageInput}
                onChange={(e) => setMessageInput(e.target.value)}
                className="flex-1"
              />
              <Button size="icon" type="submit" disabled={!messageInput.trim()}>
                <Send className="w-4 h-4" />
              </Button>
            </form>
          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center bg-background rounded-lg border">
            <div className="text-center">
              <p className="text-muted-foreground mb-4">Select a conversation to start messaging</p>
              {conversations.size === 0 && (
                <Link href="/browse">
                  <Button>Browse Announcements</Button>
                </Link>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

export default function Messages() {
  return (
    <AuthGuard>
      <MessagesContent />
    </AuthGuard>
  )
}
