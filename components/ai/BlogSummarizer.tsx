"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Sparkles, Copy, Check } from "lucide-react"

interface BlogSummarizerProps {
  content: string
  onSummaryGenerated: (summary: string) => void
}

export function BlogSummarizer({ content, onSummaryGenerated }: BlogSummarizerProps) {
  const [summary, setSummary] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [copied, setCopied] = useState(false)

  const generateSummary = async () => {
    if (!content.trim()) {
      setError("Please add some content to your blog post first")
      return
    }

    setLoading(true)
    setError("")

    try {
      const response = await fetch("/api/ai/summarize-blog", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ content }),
      })

      const data = await response.json()

      if (response.ok) {
        setSummary(data.summary)
        onSummaryGenerated(data.summary)
      } else {
        setError(data.error || "Failed to generate summary")
      }
    } catch (error) {
      setError("An error occurred while generating the summary")
    } finally {
      setLoading(false)
    }
  }

  const copySummary = async () => {
    try {
      await navigator.clipboard.writeText(summary)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      console.error("Failed to copy summary:", error)
    }
  }

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-foreground">
          <Sparkles className="h-5 w-5 text-primary" />
          AI Blog Summarizer
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground">
          Generate a concise, engaging summary of your blog post content using AI.
        </p>

        {error && (
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        <Button onClick={generateSummary} disabled={loading || !content.trim()} className="w-full">
          <Sparkles className="mr-2 h-4 w-4" />
          {loading ? "Generating Summary..." : "Generate AI Summary"}
        </Button>

        {summary && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="font-medium text-foreground">Generated Summary:</h4>
              <Button
                variant="outline"
                size="sm"
                onClick={copySummary}
                className="flex items-center gap-1 bg-transparent"
              >
                {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                {copied ? "Copied!" : "Copy"}
              </Button>
            </div>
            <Textarea
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              className="bg-input border-border"
              rows={3}
              placeholder="AI-generated summary will appear here..."
            />
            <Button variant="outline" size="sm" onClick={() => onSummaryGenerated(summary)}>
              Use This Summary
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
