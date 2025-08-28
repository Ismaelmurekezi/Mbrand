import { type NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"
import { requireAuth } from "@/lib/auth"
import type { CreateProjectData } from "@/lib/models/Project"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const category = searchParams.get("category")
    const featured = searchParams.get("featured")
    const status = searchParams.get("status") || "published"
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
        { description: { $regex: search, $options: "i" } }
      ]
    }

    const projects = await db.collection("projects").find(filter).sort({ createdAt: -1 }).toArray()

    return NextResponse.json(projects)
  } catch (error) {
    console.error("Get projects error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    await requireAuth(request, "admin")

    const projectData: CreateProjectData = await request.json()

    if (!projectData.title || !projectData.description) {
      return NextResponse.json({ error: "Title and description are required" }, { status: 400 })
    }

    const db = await getDatabase()

    const newProject = {
      ...projectData,
      status: projectData.status || "draft",
      featured: projectData.featured || false,
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    const result = await db.collection("projects").insertOne(newProject)

    return NextResponse.json({
      message: "Project created successfully",
      projectId: result.insertedId,
    })
  } catch (error) {
    console.error("Create project error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
