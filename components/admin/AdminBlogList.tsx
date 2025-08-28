"use client"

import { useState } from "react"
import { AdminLayout } from "./AdminLayout"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Plus,
  Search,
  Edit,
  Trash2,
  ExternalLink,
  Eye,
  Heart,
  MessageCircle,
  MoreHorizontal,
  Sparkles,
  FileText,
} from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import Image from "next/image"
import Link from "next/link"

const blogPosts = [
  {
    id: "1",
    title: "Modern UI Design Trends That Will Dominate 2024",
    excerpt: "Explore the latest UI design trends that are shaping the digital landscape in 2024...",
    category: "Design Trends",
    status: "published",
    featured: true,
    featuredImage: "/blog-ui-trends-2024.png",
    publishedAt: "2024-01-15",
    likes: 42,
    comments: 12,
    views: 1234,
    readTime: 8,
  },
  {
    id: "2",
    title: "Essential UX Research Methods Every Designer Should Know",
    excerpt: "A comprehensive guide to user research methods that will help you make data-driven design decisions...",
    category: "UX Research",
    status: "published",
    featured: false,
    featuredImage: "/blog-ux-research-methods.png",
    publishedAt: "2024-01-10",
    likes: 38,
    comments: 8,
    views: 987,
    readTime: 12,
  },
  {
    id: "3",
    title: "Advanced Figma Tips to Speed Up Your Design Workflow",
    excerpt: "Discover powerful Figma features and techniques that will help you design faster and more efficiently...",
    category: "Tools & Tips",
    status: "draft",
    featured: false,
    featuredImage: "/blog-figma-tips.png",
    publishedAt: "2024-01-05",
    likes: 0,
    comments: 0,
    views: 0,
    readTime: 6,
  },
]

export function AdminBlogList() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedStatus, setSelectedStatus] = useState("all")

  const filteredPosts = blogPosts.filter((post) => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = selectedStatus === "all" || post.status === selectedStatus
    return matchesSearch && matchesStatus
  })

  const handleDelete = (id: string) => {
    // Handle blog post deletion
    console.log("Delete blog post:", id)
  }

  const handleGenerateSummary = (id: string) => {
    // Handle AI summary generation
    console.log("Generate AI summary for:", id)
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Blog Posts</h1>
            <p className="text-muted-foreground">Manage your blog content</p>
          </div>
          <Button asChild>
            <Link href="/admin/blog/new">
              <Plus className="mr-2 h-4 w-4" />
              New Post
            </Link>
          </Button>
        </div>

        {/* Filters */}
        <Card className="bg-card border-border">
          <CardContent className="p-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  placeholder="Search blog posts..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-input border-border"
                />
              </div>
              <div className="flex gap-2">
                <Button
                  variant={selectedStatus === "all" ? "default" : "outline"}
                  onClick={() => setSelectedStatus("all")}
                  size="sm"
                >
                  All
                </Button>
                <Button
                  variant={selectedStatus === "published" ? "default" : "outline"}
                  onClick={() => setSelectedStatus("published")}
                  size="sm"
                >
                  Published
                </Button>
                <Button
                  variant={selectedStatus === "draft" ? "default" : "outline"}
                  onClick={() => setSelectedStatus("draft")}
                  size="sm"
                >
                  Drafts
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Blog Posts List */}
        <div className="space-y-4">
          {filteredPosts.map((post) => (
            <Card key={post.id} className="bg-card border-border">
              <CardContent className="p-6">
                <div className="flex gap-6">
                  <div className="relative w-32 h-24 flex-shrink-0 rounded-lg overflow-hidden">
                    <Image
                      src={post.featuredImage || "/placeholder.svg"}
                      alt={post.title}
                      fill
                      className="object-cover"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant="secondary">{post.category}</Badge>
                        <Badge
                          className={`${
                            post.status === "published" ? "bg-green-500 text-white" : "bg-yellow-500 text-black"
                          }`}
                        >
                          {post.status}
                        </Badge>
                        {post.featured && <Badge className="bg-primary text-primary-foreground">Featured</Badge>}
                      </div>

                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem asChild>
                            <Link href={`/admin/blog/${post.id}/edit`}>
                              <Edit className="mr-2 h-4 w-4" />
                              Edit
                            </Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleGenerateSummary(post.id)}>
                            <Sparkles className="mr-2 h-4 w-4" />
                            Generate AI Summary
                          </DropdownMenuItem>
                          <DropdownMenuItem asChild>
                            <Link href={`/blog/${post.id}`} target="_blank">
                              <ExternalLink className="mr-2 h-4 w-4" />
                              View Live
                            </Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleDelete(post.id)} className="text-destructive">
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>

                    <h3 className="text-lg font-semibold text-foreground mb-2 text-balance">{post.title}</h3>

                    <p className="text-muted-foreground text-sm mb-4 text-pretty">{post.excerpt}</p>

                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <div className="flex items-center gap-4">
                        <span>{new Date(post.publishedAt).toLocaleDateString()}</span>
                        <span>{post.readTime} min read</span>
                      </div>

                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1">
                          <Eye className="h-3 w-3" />
                          {post.views}
                        </div>
                        <div className="flex items-center gap-1">
                          <Heart className="h-3 w-3" />
                          {post.likes}
                        </div>
                        <div className="flex items-center gap-1">
                          <MessageCircle className="h-3 w-3" />
                          {post.comments}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredPosts.length === 0 && (
          <Card className="bg-card border-border">
            <CardContent className="p-12 text-center">
              <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">No blog posts found</h3>
              <p className="text-muted-foreground mb-4">
                {searchTerm ? "Try adjusting your search terms" : "Get started by creating your first blog post"}
              </p>
              <Button asChild>
                <Link href="/admin/blog/new">
                  <Plus className="mr-2 h-4 w-4" />
                  Create Post
                </Link>
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </AdminLayout>
  )
}
