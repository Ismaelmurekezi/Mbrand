import { type NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"
import { requireAuth } from "@/lib/auth"
import { ObjectId } from "mongodb"

interface RouteParams {
  params: { id: string }
}

export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    const db = await getDatabase()
    let post
    
    // Try to find by ObjectId first, then by slug/id
    try {
      post = await db.collection("blog_posts").findOne({ _id: new ObjectId(params.id) })
    } catch {
      // If ObjectId fails, try finding by slug or string id
      post = await db.collection("blog_posts").findOne({ 
        $or: [
          { slug: params.id },
          { id: params.id }
        ]
      })
    }

    if (!post) {
      return NextResponse.json({ error: "Blog post not found" }, { status: 404 })
    }

    // Increment view count
    await db.collection("blog_posts").updateOne(
      { _id: post._id }, 
      { $inc: { views: 1 } }
    )

    return NextResponse.json(post)
  } catch (error) {
    console.error("Get blog post error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function PUT(request: NextRequest, { params }: RouteParams) {
  try {
    await requireAuth(request, "admin")

    const updateData = await request.json()
    const db = await getDatabase()

    // If publishing for the first time, set publishedAt
    if (updateData.status === "published") {
      const currentPost = await db.collection("blog_posts").findOne({ _id: new ObjectId(params.id) })
      if (currentPost && currentPost.status !== "published") {
        updateData.publishedAt = new Date()
      }
    }

    const result = await db.collection("blog_posts").updateOne(
      { _id: new ObjectId(params.id) },
      {
        $set: {
          ...updateData,
          updatedAt: new Date(),
        },
      },
    )

    if (result.matchedCount === 0) {
      return NextResponse.json({ error: "Blog post not found" }, { status: 404 })
    }

    return NextResponse.json({ message: "Blog post updated successfully" })
  } catch (error) {
    console.error("Update blog post error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: RouteParams) {
  try {
    await requireAuth(request, "admin")

    const db = await getDatabase()
    const result = await db.collection("blog_posts").deleteOne({ _id: new ObjectId(params.id) })

    if (result.deletedCount === 0) {
      return NextResponse.json({ error: "Blog post not found" }, { status: 404 })
    }

    // Also delete related comments
    await db.collection("comments").deleteMany({ postId: params.id })

    return NextResponse.json({ message: "Blog post deleted successfully" })
  } catch (error) {
    console.error("Delete blog post error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
