export interface Student {
  cne: string
  nom: string
  prenom: string
  email: string
  cni: string
  filiere: string
  adresse: string
  passwordHash: string
  dateInscription: Date
  role: "etudiant" | "admin"
  status: string
}

export interface Announcement {
  id: string
  cne: string
  titre: string
  description: string
  type: "offre" | "demande"
  datePub: Date
  category?: string
  status?: "active" | "inactive"
  student?: Student
}

export interface Message {
  id: string
  senderCne: string
  receiverCne: string
  contenu: string
  dateEnvoi: Date
  read?: boolean
  sender?: Student
  receiver?: Student
}

export interface AuthSession {
  user: Student
  token: string
}
