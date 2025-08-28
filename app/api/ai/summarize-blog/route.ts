import { type NextRequest, NextResponse } from "next/server"
import { generateText } from "ai"
import { aiModel, BLOG_SUMMARIZER_PROMPT } from "@/lib/ai-config"

export async function POST(request: NextRequest) {
  try {
    const { content } = await request.json()

    if (!content) {
      return NextResponse.json({ error: "Content is required" }, { status: 400 })
    }

    const result = await generateText({
      model: aiModel,
      prompt: `${BLOG_SUMMARIZER_PROMPT}\n\n${content}`,
      maxTokens: 200,
    })

    return NextResponse.json({ summary: result.text })
  } catch (error) {
    console.error("Blog summarizer error:", error)
    return NextResponse.json({ error: "Failed to generate summary" }, { status: 500 })
  }
}