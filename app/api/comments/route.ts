import { type NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"
import { requireAuth } from "@/lib/auth"

export async function GET(request: NextRequest) {
  try {
    await requireAuth(request, "admin")

    const { searchParams } = new URL(request.url)
    const approved = searchParams.get("approved")

    const db = await getDatabase()

    const filter: any = {}
    if (approved !== null) {
      filter.approved = approved === "true"
    }

    const comments = await db.collection("comments").find(filter).sort({ createdAt: -1 }).toArray()

    return NextResponse.json(comments)
  } catch (error) {
    console.error("Get comments error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
