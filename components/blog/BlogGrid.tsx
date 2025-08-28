"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Heart, MessageCircle, Calendar, Clock, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

const blogPosts = [
  {
    id: "modern-ui-trends-2024",
    title: "Modern UI Design Trends That Will Dominate 2024",
    excerpt:
      "Explore the latest UI design trends that are shaping the digital landscape in 2024, from minimalist interfaces to bold typography choices.",
    content: "Full blog content here...",
    featuredImage: "/blog-ui-trends-2024.png",
    category: "Design Trends",
    tags: ["UI Design", "Trends", "2024"],
    publishedAt: "2024-01-15",
    readTime: 8,
    likes: 42,
    comments: 12,
    featured: true,
  },
  {
    id: "ux-research-methods",
    title: "Essential UX Research Methods Every Designer Should Know",
    excerpt:
      "A comprehensive guide to user research methods that will help you make data-driven design decisions and create better user experiences.",
    content: "Full blog content here...",
    featuredImage: "/blog-ux-research-methods.png",
    category: "UX Research",
    tags: ["UX Research", "Methods", "User Testing"],
    publishedAt: "2024-01-10",
    readTime: 12,
    likes: 38,
    comments: 8,
    featured: false,
  },
  {
    id: "figma-advanced-tips",
    title: "Advanced Figma Tips to Speed Up Your Design Workflow",
    excerpt:
      "Discover powerful Figma features and techniques that will help you design faster and more efficiently, from components to auto-layout.",
    content: "Full blog content here...",
    featuredImage: "/blog-figma-tips.png",
    category: "Tools & Tips",
    tags: ["Figma", "Productivity", "Design Tools"],
    publishedAt: "2024-01-05",
    readTime: 6,
    likes: 56,
    comments: 15,
    featured: false,
  },
]

const categories = [
  { id: "all", label: "All Posts" },
  { id: "Design Trends", label: "Design Trends" },
  { id: "UX Research", label: "UX Research" },
  { id: "Tools & Tips", label: "Tools & Tips" },
]

export function BlogGrid() {
  const [activeCategory, setActiveCategory] = useState("all")
  const [likedPosts, setLikedPosts] = useState<Set<string>>(new Set())
  const [posts, setPosts] = useState(blogPosts)
  const [loading, setLoading] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPosts, setTotalPosts] = useState(0)
  const postsPerPage = 6

  // Refresh data when component mounts or when returning from create page
  useEffect(() => {
    const handleFocus = () => {
      fetchPosts(currentPage)
    }
    window.addEventListener('focus', handleFocus)
    return () => window.removeEventListener('focus', handleFocus)
  }, [currentPage])

  useEffect(() => {
    fetchPosts(currentPage)
  }, [currentPage])

  useEffect(() => {
    setCurrentPage(1)
    fetchPosts(1)
  }, [activeCategory])

  const fetchPosts = async (page = 1) => {
    setLoading(true)
    try {
      const skip = (page - 1) * postsPerPage
      const response = await fetch(`/api/blog?status=published&limit=${postsPerPage}&skip=${skip}`)
      if (response.ok) {
        const data = await response.json()
        setPosts(data.posts || [])
        setTotalPosts(data.total || 0)
      }
    } catch (error) {
      console.error('Failed to fetch posts:', error)
      // Keep using static data as fallback
    } finally {
      setLoading(false)
    }
  }

  const filteredPosts =
    activeCategory === "all" ? posts : posts.filter((post) => post.category === activeCategory)

  const handleLike = async (postId: string) => {
    try {
      const response = await fetch(`/api/blog/${postId}/like`, {
        method: 'POST',
      })
      
      if (response.ok) {
        const data = await response.json()
        // Update the post in the list with new like count
        setPosts(prevPosts => 
          prevPosts.map(post => 
            post._id === postId || post.id === postId 
              ? { ...post, likes: data.likes, userLiked: data.userLiked }
              : post
          )
        )
        
        // Update local liked state
        setLikedPosts((prev) => {
          const newSet = new Set(prev)
          if (data.userLiked) {
            newSet.add(postId)
          } else {
            newSet.delete(postId)
          }
          return newSet
        })
      }
    } catch (error) {
      console.error('Failed to like post:', error)
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={activeCategory === category.id ? "default" : "outline"}
              onClick={() => setActiveCategory(category.id)}
              className="rounded-full"
            >
              {category.label}
            </Button>
          ))}
        </div>

        {/* Blog Posts Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post) => (
            <Card
              key={post.id}
              className="group overflow-hidden bg-card border-border hover:border-primary/50 transition-all duration-300"
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={post.featuredImage || "/placeholder.svg"}
                  alt={post.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                {post.featured && (
                  <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">Featured</Badge>
                )}
              </div>

              <CardHeader className="pb-3">
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {formatDate(post.publishedAt)}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {post.readTime} min read
                  </div>
                </div>

                <Badge variant="secondary" className="w-fit mb-2">
                  {post.category}
                </Badge>

                <h3 className="text-lg font-semibold text-foreground leading-tight text-balance">{post.title}</h3>
              </CardHeader>

              <CardContent className="pt-0">
                <p className="text-muted-foreground text-sm leading-relaxed mb-4 text-pretty">{post.excerpt}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {post.tags.slice(0, 2).map((tag) => (
                    <Badge key={tag} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => handleLike(post._id || post.id)}
                      className="flex items-center gap-1 text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      <Heart className={`w-4 h-4 ${likedPosts.has(post._id || post.id) ? "fill-primary text-primary" : ""}`} />
                      {post.likes || 0}
                    </button>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <MessageCircle className="w-4 h-4" />
                      {post.comments}
                    </div>
                  </div>

                  <Button asChild variant="ghost" size="sm" className="p-0 h-auto text-primary hover:text-primary/80">
                    <Link href={`/blog/${post._id || post.id}`}>
                      Read More
                      <ArrowRight className="ml-1 h-3 w-3" />
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Pagination */}
        {totalPosts > postsPerPage && (
          <div className="flex justify-center items-center gap-4 mt-12">
            <Button
              variant="outline"
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1 || loading}
            >
              <ChevronLeft className="h-4 w-4 mr-2" />
              Previous
            </Button>
            
            <span className="text-sm text-muted-foreground">
              Page {currentPage} of {Math.ceil(totalPosts / postsPerPage)}
            </span>
            
            <Button
              variant="outline"
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, Math.ceil(totalPosts / postsPerPage)))}
              disabled={currentPage >= Math.ceil(totalPosts / postsPerPage) || loading}
            >
              Next
              <ChevronRight className="h-4 w-4 ml-2" />
            </Button>
          </div>
        )}
      </div>
    </section>
  )
}
