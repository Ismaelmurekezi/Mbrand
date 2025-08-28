import { type NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"
import { requireAuth } from "@/lib/auth"
import { ObjectId } from "mongodb"

interface RouteParams {
  params: { id: string }
}

export async function POST(request: NextRequest, { params }: RouteParams) {
  try {
    await requireAuth(request, "admin")

    const db = await getDatabase()
    const result = await db
      .collection("comments")
      .updateOne({ _id: new ObjectId(params.id) }, { $set: { approved: true } })

    if (result.matchedCount === 0) {
      return NextResponse.json({ error: "Comment not found" }, { status: 404 })
    }

    return NextResponse.json({ message: "Comment approved successfully" })
  } catch (error) {
    console.error("Approve comment error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
