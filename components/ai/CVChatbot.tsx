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
      
      if (!res.ok) {
        const errorData = await res.json()
        throw new Error(errorData.error || 'Failed to get response')
      }

      const payload = await res.json()
      const assistantMsg: Message = {
        id: payload.id || `s-${Date.now()}`,
        role: "assistant",
        content: payload.content || payload.text || 'No response received',
        timestamp: payload.timestamp || new Date().toISOString(),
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

export default function CVChatbot() {
  const { messages, input, handleInputChange, handleSubmit, isLoading } = useChat()
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`mb-2 w-14 h-14 bg-primary text-primary-foreground rounded-full shadow-lg hover:bg-primary/90 transition-all duration-300 flex items-center justify-center ${
          isOpen ? 'rotate-45' : ''
        }`}
      >
        {isOpen ? (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
        )}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="w-80 h-96 bg-card border border-border rounded-lg shadow-lg flex flex-col animate-in slide-in-from-bottom-2 duration-300">
          <div className="p-3 border-b border-border bg-muted rounded-t-lg">
            <h3 className="font-semibold text-foreground">CV Assistant</h3>
            <p className="text-xs text-muted-foreground">Ask me about Ismael's experience</p>
          </div>
          <div className="flex-1 overflow-y-auto p-3 space-y-2">
            {messages.length === 0 && (
              <div className="text-sm text-muted-foreground text-center py-4">
                👋 Hi! Ask me anything about Ismael's background, skills, or experience.
              </div>
            )}
            {messages.map((msg) => (
              <div key={msg.id} className={`p-2 rounded-lg max-w-[85%] ${msg.role === 'user' ? 'bg-primary text-primary-foreground ml-auto' : 'bg-muted text-foreground'}`}>
                <div className="text-sm">{msg.content}</div>
              </div>
            ))}
            {isLoading && (
              <div className="flex items-center space-x-2 text-muted-foreground">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary"></div>
                <span className="text-sm">Thinking...</span>
              </div>
            )}
          </div>
          <form onSubmit={handleSubmit} className="p-3 border-t border-border">
            <input
              type="text"
              value={input}
              onChange={handleInputChange}
              placeholder="Ask about my experience..."
              className="w-full p-2 border border-border rounded-md text-sm bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              disabled={isLoading}
            />
          </form>
        </div>
      )}
    </div>
  )
}