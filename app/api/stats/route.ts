import { type NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"
import { requireAuth } from "@/lib/auth"

export async function GET(request: NextRequest) {
  try {
    await requireAuth(request, "admin")

    const db = await getDatabase()

    // Get current date for monthly stats
    const now = new Date()
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1)

    const [totalProjects, monthlyProjects, totalBlogPosts, monthlyBlogPosts, totalUsers, totalViews, pendingComments] =
      await Promise.all([
        db.collection("projects").countDocuments({ status: "published" }),
        db.collection("projects").countDocuments({
          status: "published",
          createdAt: { $gte: startOfMonth },
        }),
        db.collection("blog_posts").countDocuments({ status: "published" }),
        db.collection("blog_posts").countDocuments({
          status: "published",
          publishedAt: { $gte: startOfMonth },
        }),
        db.collection("users").countDocuments(),
        db
          .collection("blog_posts")
          .aggregate([{ $group: { _id: null, totalViews: { $sum: "$views" } } }])
          .toArray()
          .then((result) => result[0]?.totalViews || 0),
        db.collection("comments").countDocuments({ approved: false }),
      ])

    return NextResponse.json({
      projects: {
        total: totalProjects,
        monthly: monthlyProjects,
      },
      blogPosts: {
        total: totalBlogPosts,
        monthly: monthlyBlogPosts,
      },
      users: {
        total: totalUsers,
      },
      views: {
        total: totalViews,
      },
      comments: {
        pending: pendingComments,
      },
    })
  } catch (error) {
    console.error("Get stats error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
