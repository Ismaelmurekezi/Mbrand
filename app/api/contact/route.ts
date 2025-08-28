import { type NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"

export async function POST(request: NextRequest) {
  try {
    const { name, email, message } = await request.json()

    if (!name || !email || !message) {
      return NextResponse.json({ error: "Name, email, and message are required" }, { status: 400 })
    }

    const db = await getDatabase()

    const contactSubmission = {
      name,
      email,
      message,
      read: false,
      createdAt: new Date(),
    }

    const result = await db.collection("contact_submissions").insertOne(contactSubmission)

    // In a real application, you might want to send an email notification here

    return NextResponse.json({
      message: "Contact form submitted successfully",
      submissionId: result.insertedId,
    })
  } catch (error) {
    console.error("Contact form error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  try {
    // Only admin can view contact submissions
    const user = await getAuthUser(request)
    if (!user || user.role !== "admin") {
      return NextResponse.json({ error: "Admin access required" }, { status: 403 })
    }

    const db = await getDatabase()
    const submissions = await db.collection("contact_submissions").find({}).sort({ createdAt: -1 }).toArray()

    return NextResponse.json(submissions)
  } catch (error) {
    console.error("Get contact submissions error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
