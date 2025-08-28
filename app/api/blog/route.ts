import { type NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"
import { requireAuth } from "@/lib/auth"
import type { CreateBlogData } from "@/lib/models/Blog"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const category = searchParams.get("category")
    const featured = searchParams.get("featured")
    const status = searchParams.get("status") || "published"
    const limit = Number.parseInt(searchParams.get("limit") || "10")
    const skip = Number.parseInt(searchParams.get("skip") || "0")
    const search = searchParams.get("search")

    const db = await getDatabase()

    const filter: any = { status }

    if (category && category !== "all") {
      filter.category = category
    }

    if (featured === "true") {
      filter.featured = true
    }

    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: "i" } },
        { excerpt: { $regex: search, $options: "i" } },
        { content: { $regex: search, $options: "i" } }
      ]
    }

    const posts = await db
      .collection("blog_posts")
      .find(filter)
      .sort({ createdAt: -1, publishedAt: -1 })
      .skip(skip)
      .limit(limit)
      .toArray()

    const total = await db.collection("blog_posts").countDocuments(filter)

    return NextResponse.json({ posts, total })
  } catch (error) {
    console.error("Get blog posts error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    await requireAuth(request, "admin")

    const blogData: CreateBlogData = await request.json()

    if (!blogData.title || !blogData.content) {
      return NextResponse.json({ error: "Title and content are required" }, { status: 400 })
    }

    const db = await getDatabase()

    // Calculate read time (rough estimate: 200 words per minute)
    const wordCount = blogData.content.split(/\s+/).length
    const readTime = Math.ceil(wordCount / 200)

    const newPost = {
      ...blogData,
      readTime: blogData.readTime || readTime,
      status: blogData.status || "draft",
      featured: blogData.featured || false,
      likes: 0,
      views: 0,
      publishedAt: blogData.status === "published" ? new Date() : undefined,
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    const result = await db.collection("blog_posts").insertOne(newPost)

    return NextResponse.json({
      message: "Blog post created successfully",
      postId: result.insertedId,
    })
  } catch (error) {
    console.error("Create blog post error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
