import { type NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"
import { hashPassword, requireAuth } from "@/lib/auth"
import type { CreateUserData } from "@/lib/models/User"

export async function POST(request: NextRequest) {
  try {
    // Only admin can register new users
    await requireAuth(request, "admin")

    const userData: CreateUserData = await request.json()

    if (!userData.email || !userData.password || !userData.name) {
      return NextResponse.json({ error: "Email, password, and name are required" }, { status: 400 })
    }

    const db = await getDatabase()

    // Check if user already exists
    const existingUser = await db.collection("users").findOne({ email: userData.email })
    if (existingUser) {
      return NextResponse.json({ error: "User already exists" }, { status: 409 })
    }

    const hashedPassword = await hashPassword(userData.password)

    const newUser = {
      ...userData,
      password: hashedPassword,
      role: userData.role || "user",
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    const result = await db.collection("users").insertOne(newUser)

    return NextResponse.json({
      message: "User created successfully",
      userId: result.insertedId,
    })
  } catch (error) {
    console.error("Registration error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
