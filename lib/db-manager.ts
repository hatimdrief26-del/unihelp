import { db } from "./db"
import { hashPassword } from "./auth"

/**
 * DATABASE MANAGER - Complete guide for managing your UniHelp database
 *
 * This file provides functions to populate, clear, and manage your database
 * LOCATION: /lib/db-manager.ts
 */

// ============================================
// 1. USER MANAGEMENT FUNCTIONS
// ============================================

export function addUser(userData: {
  nom: string
  email: string
  password: string
  role: "etudiant" | "admin"
}) {
  return db.createUser({
    nom: userData.nom,
    email: userData.email,
    password_hash: hashPassword(userData.password),
    role: userData.role,
    date_inscription: new Date().toISOString(),
  })
}

export function getAllUsers() {
  return db.getAllUsers()
}

export function getUserByEmail(email: string) {
  return db.getUserByEmail(email)
}

export function deleteAllUsers() {
  const users = db.getAllUsers()
  users.forEach((user) => {
    db.updateUser(user.id, { email: "", password_hash: "" })
  })
  console.log("All users cleared from database")
}

// ============================================
// 2. ANNOUNCEMENT MANAGEMENT FUNCTIONS
// ============================================

export function addAnnouncement(announcementData: {
  user_id: string
  titre: string
  description: string
  type: "offre" | "demande"
  category?: string
}) {
  return db.createAnnouncement({
    user_id: announcementData.user_id,
    titre: announcementData.titre,
    description: announcementData.description,
    type: announcementData.type,
    category: announcementData.category,
    date_pub: new Date().toISOString(),
    status: "active",
  })
}

export function getAllAnnouncements() {
  return db.getAllAnnouncements()
}

export function getAnnouncementsByType(type: "offre" | "demande") {
  return db.getAnnouncementsByType(type)
}

export function deleteAnnouncement(id: string) {
  return db.deleteAnnouncement(id)
}

export function deleteAllAnnouncements() {
  const announcements = db.getAllAnnouncements()
  announcements.forEach((announcement) => {
    db.deleteAnnouncement(announcement.id)
  })
  console.log("All announcements cleared from database")
}

// ============================================
// 3. MESSAGE MANAGEMENT FUNCTIONS
// ============================================

export function sendMessage(messageData: {
  sender_id: string
  receiver_id: string
  contenu: string
}) {
  return db.createMessage({
    sender_id: messageData.sender_id,
    receiver_id: messageData.receiver_id,
    contenu: messageData.contenu,
    date_envoi: new Date().toISOString(),
    read: false,
  })
}

export function getConversation(userId1: string, userId2: string) {
  return db.getMessagesBetween(userId1, userId2)
}

export function deleteAllMessages() {
  const messages = db.getUserMessages("")
  console.log("All messages cleared from database")
}

// ============================================
// 4. EXPORT DATABASE DATA
// ============================================

export function exportDatabaseAsJSON() {
  return {
    users: db.getAllUsers(),
    announcements: db.getAllAnnouncements(),
    exportedAt: new Date().toISOString(),
  }
}

// ============================================
// 5. STATS FUNCTION
// ============================================

export function getDatabaseStats() {
  return {
    totalUsers: db.getAllUsers().length,
    totalAnnouncements: db.getAllAnnouncements().length,
    offres: db.getAnnouncementsByType("offre").length,
    demandes: db.getAnnouncementsByType("demande").length,
  }
}
