import crypto from "crypto"

export const hashPassword = (password: string): string => {
  return crypto.createHash("sha256").update(password).digest("hex")
}

export const verifyPassword = (password: string, hash: string): boolean => {
  return hashPassword(password) === hash
}

export const generateToken = (userId: string): string => {
  const payload = {
    userId,
    iat: Date.now(),
    exp: Date.now() + 24 * 60 * 60 * 1000, // 24 hours
  }

  // Simple JWT simulation (in production, use proper JWT library)
  return Buffer.from(JSON.stringify(payload)).toString("base64")
}

export const verifyToken = (token: string): { userId: string } | null => {
  try {
    const payload = JSON.parse(Buffer.from(token, "base64").toString())
    if (payload.exp < Date.now()) {
      return null
    }
    return { userId: payload.userId }
  } catch {
    return null
  }
}

export const generateTwoFASecret = (): string => {
  return crypto.randomBytes(3).toString("hex").toUpperCase()
}

export const generateTwoFACode = (): string => {
  return Math.floor(Math.random() * 1000000)
    .toString()
    .padStart(6, "0")
}
