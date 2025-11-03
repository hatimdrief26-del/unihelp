import { PrismaClient } from "@prisma/client"

const prismaClientSingleton = () => {
  return new PrismaClient()
}

type PrismaClientSingleton = ReturnType<typeof prismaClientSingleton>

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClientSingleton | undefined
}

export const prisma = globalForPrisma.prisma ?? prismaClientSingleton()

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma

// Legacy db interface for backward compatibility
export const db = {
  // User methods
  async getUserByEmail(email: string) {
    return await prisma.student.findUnique({
      where: { email },
    })
  },

  async getUserByCne(cne: string) {
    return await prisma.student.findUnique({
      where: { cne },
    })
  },

  async getUserById(id: string) {
    return await prisma.student.findUnique({
      where: { cne: id },
    })
  },

  async getAllUsers() {
    return await prisma.student.findMany()
  },

  async createUser(userData: {
    cne: string
    nom: string
    prenom: string
    email: string
    cni: string
    filiere: string
    adresse: string
    password_hash: string
    role?: string
    date_inscription?: string
  }) {
    return await prisma.student.create({
      data: {
        cne: userData.cne,
        nom: userData.nom,
        prenom: userData.prenom,
        email: userData.email,
        cni: userData.cni,
        filiere: userData.filiere,
        adresse: userData.adresse,
        passwordHash: userData.password_hash,
        role: userData.role || "etudiant",
        dateInscription: userData.date_inscription ? new Date(userData.date_inscription) : new Date(),
      },
    })
  },

  async updateUser(cne: string, updates: any) {
    return await prisma.student.update({
      where: { cne },
      data: updates,
    })
  },

  // Announcement methods
  async createAnnouncement(data: {
    cne: string
    titre: string
    description: string
    type: string
    category?: string
    date_pub?: string
  }) {
    return await prisma.announcement.create({
      data: {
        cne: data.cne,
        titre: data.titre,
        description: data.description,
        type: data.type,
        category: data.category,
        datePub: data.date_pub ? new Date(data.date_pub) : new Date(),
      },
    })
  },

  async getAllAnnouncements() {
    return await prisma.announcement.findMany({
      include: {
        student: true,
      },
    })
  },

  async getAnnouncementsByCne(cne: string) {
    return await prisma.announcement.findMany({
      where: { cne },
      include: {
        student: true,
      },
    })
  },

  async deleteAnnouncement(id: string) {
    return await prisma.announcement.delete({
      where: { id },
    })
  },

  // Message methods
  async createMessage(data: {
    sender_cne: string
    receiver_cne: string
    contenu: string
  }) {
    return await prisma.message.create({
      data: {
        senderCne: data.sender_cne,
        receiverCne: data.receiver_cne,
        contenu: data.contenu,
        dateEnvoi: new Date(),
      },
      include: {
        sender: true,
        receiver: true,
      },
    })
  },

  async getMessagesBetween(cne1: string, cne2: string) {
    return await prisma.message.findMany({
      where: {
        OR: [
          {
            AND: [{ senderCne: cne1 }, { receiverCne: cne2 }],
          },
          {
            AND: [{ senderCne: cne2 }, { receiverCne: cne1 }],
          },
        ],
      },
      include: {
        sender: true,
        receiver: true,
      },
      orderBy: {
        dateEnvoi: "asc",
      },
    })
  },
}
