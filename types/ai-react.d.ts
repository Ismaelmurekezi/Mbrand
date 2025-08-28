declare module "ai/react" {
  import * as React from "react"

  type Message = {
    id: string
    role: "user" | "assistant" | "system"
    content: string
  }

  type UseChatOptions = {
    api?: string
    initialMessages?: Message[]
    [key: string]: any
  }

  export function useChat(options?: UseChatOptions): {
    messages: Message[]
    input: string
    handleInputChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void
    handleSubmit: (e?: React.FormEvent) => Promise<void>
    isLoading: boolean
    [key: string]: any
  }

  export default undefined
}