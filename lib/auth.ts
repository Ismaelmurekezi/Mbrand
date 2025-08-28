import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import type { NextRequest } from "next/server"
import { getDatabase } from "./mongodb"
import type { User } from "./models/User"

const JWT_SECRET = process.env.JWT_SECRET

if (!JWT_SECRET) {
  console.warn("JWT_SECRET is not set. Authentication features will be disabled.")
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12)
}

export async function verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
  return bcrypt.compare(password, hashedPassword)
}

export function generateToken(userId: string, email: string, role: string): string {
  if (!JWT_SECRET) {
    throw new Error("JWT_SECRET is not configured")
  }
  return jwt.sign({ userId, email, role }, JWT_SECRET, { expiresIn: "7d" })
}

export function verifyToken(token: string): { userId: string; email: string; role: string } | null {
  try {
    if (!JWT_SECRET) {
      return null
    }
    return jwt.verify(token, JWT_SECRET) as { userId: string; email: string; role: string }
  } catch {
    return null
  }
}

export async function getAuthUser(request: NextRequest): Promise<User | null> {
  try {
    const token = request.cookies.get("auth-token")?.value
    if (!token) return null

    const decoded = verifyToken(token)
    if (!decoded) return null

    const db = await getDatabase()
    const { ObjectId } = await import("mongodb")
    const user = await db.collection("users").findOne({ _id: new ObjectId(decoded.userId) })

    if (!user) return null

    return {
      ...user,
      _id: user._id.toString(),
    } as User
  } catch {
    return null
  }
}

export async function requireAuth(request: NextRequest, requiredRole?: "admin"): Promise<User> {
  try {
    const user = await getAuthUser(request)

    if (!user) {
      throw new Error("Authentication required")
    }

    if (requiredRole && user.role !== requiredRole) {
      throw new Error("Insufficient permissions")
    }

    return user
  } catch (error) {
    // For development, allow bypassing auth
    if (process.env.NODE_ENV === 'development') {
      console.warn('Auth bypassed in development mode')
      return {
        _id: 'dev-user',
        email: 'dev@example.com',
        role: 'admin',
        name: 'Dev User'
      } as User
    }
    throw error
  }
}
