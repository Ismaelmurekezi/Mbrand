"use client"

import { useState } from "react"

export interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp?: string
}

export interface UseChatOptions {
  api?: string
  initialMessages?: Message[]
}

export function useChat(options: UseChatOptions = {}) {
  const api = options.api ?? "/api/ai/chat"
  const [messages, setMessages] = useState<Message[]>(options.initialMessages ?? [])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setInput(e.target.value)
  }

  const handleSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault()
    const text = input.trim()
    if (!text) return

    const userMsg: Message = {
      id: `u-${Date.now()}`,
      role: "user",
      content: text,
      timestamp: new Date().toISOString(),
    }

    setMessages((prev) => [...prev, userMsg])
    setInput("")
    setIsLoading(true)

    try {
      const res = await fetch(api, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text }),
      })
      if (!res.ok) throw new Error(await res.text())

      const payload = await res.json()
      const assistantMsg: Message = {
        id: payload.id ?? `s-${Date.now()}`,
        role: payload.role ?? "assistant",
        content: payload.content ?? String(payload),
        timestamp: payload.timestamp ?? new Date().toISOString(),
      }

      setMessages((prev) => [...prev, assistantMsg])
    } catch (err: any) {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: "assistant",
          content: "Error: " + (err?.message ?? String(err)),
          timestamp: new Date().toISOString(),
        },
      ])
    } finally {
      setIsLoading(false)
    }
  }

  return { messages, input, handleInputChange, handleSubmit, isLoading }
}