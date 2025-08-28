import { type NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"
import type { CreateCommentData } from "@/lib/models/Blog"

interface RouteParams {
  params: { id: string }
}

export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    const db = await getDatabase()
    const comments = await db
      .collection("comments")
      .find({ postId: params.id, approved: true })
      .sort({ createdAt: -1 })
      .toArray()

    return NextResponse.json(comments)
  } catch (error) {
    console.error("Get comments error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function POST(request: NextRequest, { params }: RouteParams) {
  try {
    const commentData: CreateCommentData = await request.json()

    if (!commentData.name || !commentData.email || !commentData.content) {
      return NextResponse.json({ error: "Name, email, and content are required" }, { status: 400 })
    }

    const db = await getDatabase()

    const newComment = {
      ...commentData,
      postId: params.id,
      approved: false, // Comments need approval
      createdAt: new Date(),
    }

    const result = await db.collection("comments").insertOne(newComment)

    return NextResponse.json({
      message: "Comment submitted for approval",
      commentId: result.insertedId,
    })
  } catch (error) {
    console.error("Create comment error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
