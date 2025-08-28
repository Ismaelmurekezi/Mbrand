"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Heart, MessageCircle, Calendar, Clock, ArrowLeft, Send } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

interface BlogPost {
  title: string
  content: string
  excerpt: string
  featuredImage: string
  category: string
  tags: string[]
  publishedAt: string
  readTime: number
  likes: number
  comments: number
}

interface BlogPostContentProps {
  post: BlogPost
}

export function BlogPostContent({ post }: BlogPostContentProps) {
  const [liked, setLiked] = useState(false)
  const [commentForm, setCommentForm] = useState({
    name: "",
    email: "",
    comment: "",
  })

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle comment submission
    console.log("Comment submitted:", commentForm)
    setCommentForm({ name: "", email: "", comment: "" })
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setCommentForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  return (
    <div className="py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Button variant="ghost" asChild className="mb-8">
          <Link href="/blog">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Blog
          </Link>
        </Button>

        {/* Article Header */}
        <article className="mb-12">
          <div className="mb-6">
            <Badge variant="secondary" className="mb-4">
              {post.category}
            </Badge>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">{post.title}</h1>

            <div className="flex items-center gap-6 text-sm text-muted-foreground mb-6">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                {formatDate(post.publishedAt)}
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                {post.readTime} min read
              </div>
            </div>

            <div className="flex items-center gap-4 mb-8">
              <button
                onClick={() => setLiked(!liked)}
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                <Heart className={`w-5 h-5 ${liked ? "fill-primary text-primary" : ""}`} />
                {post.likes + (liked ? 1 : 0)} likes
              </button>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MessageCircle className="w-5 h-5" />
                {post.comments} comments
              </div>
            </div>
          </div>

          {/* Featured Image */}
          <div className="relative h-96 rounded-lg overflow-hidden mb-8">
            <Image src={post.featuredImage || "/placeholder.svg"} alt={post.title} fill className="object-cover" />
          </div>

          {/* Article Content */}
          <div
            className="prose prose-lg max-w-none prose-headings:text-foreground prose-p:text-muted-foreground prose-strong:text-foreground prose-a:text-primary"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mt-8 pt-8 border-t border-border">
            {post.tags.map((tag) => (
              <Badge key={tag} variant="outline">
                {tag}
              </Badge>
            ))}
          </div>
        </article>

        {/* Comments Section */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-xl text-foreground">Comments ({post.comments})</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Comment Form */}
            <form onSubmit={handleCommentSubmit} className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <Input
                  name="name"
                  placeholder="Your Name"
                  value={commentForm.name}
                  onChange={handleInputChange}
                  required
                  className="bg-input border-border"
                />
                <Input
                  name="email"
                  type="email"
                  placeholder="Your Email"
                  value={commentForm.email}
                  onChange={handleInputChange}
                  required
                  className="bg-input border-border"
                />
              </div>
              <Textarea
                name="comment"
                placeholder="Write your comment..."
                rows={4}
                value={commentForm.comment}
                onChange={handleInputChange}
                required
                className="bg-input border-border resize-none"
              />
              <Button type="submit">
                <Send className="w-4 h-4 mr-2" />
                Post Comment
              </Button>
            </form>

            {/* Sample Comments */}
            <div className="space-y-4 pt-6 border-t border-border">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <span className="text-primary font-medium">JD</span>
                  </div>
                  <div>
                    <p className="font-medium text-foreground">John Doe</p>
                    <p className="text-sm text-muted-foreground">2 days ago</p>
                  </div>
                </div>
                <p className="text-muted-foreground ml-13">
                  Great insights on the current design trends! I especially appreciate the section on minimalist
                  maximalism. It's exactly what I've been seeing in recent projects.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Related Posts */}
        <div className="mt-12">
          <h3 className="text-2xl font-bold text-foreground mb-6">Related Posts</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="bg-card border-border hover:border-primary/50 transition-all duration-300">
              <div className="relative h-32 overflow-hidden">
                <Image src="/blog-ux-research-methods.png" alt="UX Research Methods" fill className="object-cover" />
              </div>
              <CardContent className="p-4">
                <h4 className="font-semibold text-foreground mb-2">Essential UX Research Methods</h4>
                <p className="text-sm text-muted-foreground">A comprehensive guide to user research methods...</p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border hover:border-primary/50 transition-all duration-300">
              <div className="relative h-32 overflow-hidden">
                <Image src="/blog-figma-tips.png" alt="Figma Tips" fill className="object-cover" />
              </div>
              <CardContent className="p-4">
                <h4 className="font-semibold text-foreground mb-2">Advanced Figma Tips</h4>
                <p className="text-sm text-muted-foreground">Discover powerful Figma features and techniques...</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
