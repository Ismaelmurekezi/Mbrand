import { type NextRequest, NextResponse } from "next/server"
import { generateText } from "ai"
import { aiModel, CV_CHATBOT_PROMPT } from "@/lib/ai-config"

export async function POST(request: NextRequest) {
  try {
    const { message, conversationHistory = [] } = await request.json()

    if (!message) {
      return NextResponse.json({ error: "Message is required" }, { status: 400 })
    }

    // Build conversation context
    const messages = [
      { role: "system", content: CV_CHATBOT_PROMPT },
      ...conversationHistory,
      { role: "user", content: message },
    ]

    const result = await generateText({
      model: aiModel,
      messages: messages as any,
      maxTokens: 300,
    })

    return NextResponse.json({
      id: `msg-${Date.now()}`,
      role: "assistant",
      content: result.text,
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    console.error("Chatbot error:", error)
    return NextResponse.json({ error: "Failed to process chat message" }, { status: 500 })
  }
}
