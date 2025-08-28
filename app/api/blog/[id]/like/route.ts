import { type NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"
import { ObjectId } from "mongodb"

interface RouteParams {
  params: { id: string }
}

export async function POST(request: NextRequest, { params }: RouteParams) {
  try {
    const clientIP = request.headers.get("x-forwarded-for") || request.headers.get("x-real-ip") || "unknown"

    const db = await getDatabase()

    // Check if this IP has already liked this post
    const existingLike = await db.collection("likes").findOne({
      postId: params.id,
      ipAddress: clientIP,
    })

    if (existingLike) {
      // Unlike - remove the like and decrement counter
      await db.collection("likes").deleteOne({ _id: existingLike._id })
      await db.collection("blog_posts").updateOne({ _id: new ObjectId(params.id) }, { $inc: { likes: -1 } })
      return NextResponse.json({ message: "Post unliked", liked: false })
    } else {
      // Like - add the like and increment counter
      await db.collection("likes").insertOne({
        postId: params.id,
        ipAddress: clientIP,
        createdAt: new Date(),
      })
      await db.collection("blog_posts").updateOne({ _id: new ObjectId(params.id) }, { $inc: { likes: 1 } })
      return NextResponse.json({ message: "Post liked", liked: true })
    }
  } catch (error) {
    console.error("Like/unlike error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
