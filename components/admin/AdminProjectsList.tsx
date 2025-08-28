"use client"

import { useState, useEffect } from "react"
import { AdminLayout } from "./AdminLayout"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Plus, Search, Edit, Trash2, ExternalLink, Eye, MoreHorizontal, FolderOpen } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import Image from "next/image"
import Link from "next/link"

const projects = [
  {
    id: "1",
    title: "E-commerce Platform",
    category: "web-design",
    status: "published",
    featured: true,
    featuredImage: "/modern-ecommerce-website.png",
    createdAt: "2024-01-15",
    views: 245,
  },
  {
    id: "2",
    title: "Mobile Banking App",
    category: "mobile-design",
    status: "published",
    featured: true,
    featuredImage: "/mobile-banking-app.png",
    createdAt: "2024-01-10",
    views: 189,
  },
  {
    id: "3",
    title: "Brand Identity System",
    category: "branding",
    status: "draft",
    featured: false,
    featuredImage: "/brand-identity-design-system.png",
    createdAt: "2024-01-05",
    views: 67,
  },
]

export function AdminProjectsList() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [projectsList, setProjectsList] = useState(projects)
  const [loading, setLoading] = useState(false)

  // Refresh data when component mounts or when returning from create page
  useEffect(() => {
    const handleFocus = () => {
      fetchProjects()
    }
    window.addEventListener('focus', handleFocus)
    return () => window.removeEventListener('focus', handleFocus)
  }, [])

  useEffect(() => {
    fetchProjects()
  }, [])

  const fetchProjects = async () => {
    setLoading(true)
    try {
      const response = await fetch('/api/projects')
      if (response.ok) {
        const data = await response.json()
        setProjectsList(data || [])
      }
    } catch (error) {
      console.error('Failed to fetch projects:', error)
    } finally {
      setLoading(false)
    }
  }

  const filteredProjects = projectsList.filter((project) => {
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "all" || project.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const handleDelete = (id: string) => {
    // Handle project deletion
    console.log("Delete project:", id)
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Projects</h1>
            <p className="text-muted-foreground">Manage your portfolio projects</p>
          </div>
          <Button asChild>
            <Link href="/admin/projects/new">
              <Plus className="mr-2 h-4 w-4" />
              New Project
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
                  placeholder="Search projects..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-input border-border"
                />
              </div>
              <div className="flex gap-2">
                <Button
                  variant={selectedCategory === "all" ? "default" : "outline"}
                  onClick={() => setSelectedCategory("all")}
                  size="sm"
                >
                  All
                </Button>
                <Button
                  variant={selectedCategory === "web-design" ? "default" : "outline"}
                  onClick={() => setSelectedCategory("web-design")}
                  size="sm"
                >
                  Web Design
                </Button>
                <Button
                  variant={selectedCategory === "mobile-design" ? "default" : "outline"}
                  onClick={() => setSelectedCategory("mobile-design")}
                  size="sm"
                >
                  Mobile Design
                </Button>
                <Button
                  variant={selectedCategory === "branding" ? "default" : "outline"}
                  onClick={() => setSelectedCategory("branding")}
                  size="sm"
                >
                  Branding
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <Card key={project.id} className="bg-card border-border overflow-hidden">
              <div className="relative h-48">
                <Image
                  src={project.featuredImage || "/placeholder.svg"}
                  alt={project.title}
                  fill
                  className="object-cover"
                />
                {project.featured && (
                  <Badge className="absolute top-3 left-3 bg-primary text-primary-foreground">Featured</Badge>
                )}
                <Badge
                  className={`absolute top-3 right-3 ${
                    project.status === "published" ? "bg-green-500 text-white" : "bg-yellow-500 text-black"
                  }`}
                >
                  {project.status}
                </Badge>
              </div>

              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-foreground text-lg leading-tight">{project.title}</h3>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem asChild>
                        <Link href={`/admin/projects/${project.id}/edit`}>
                          <Edit className="mr-2 h-4 w-4" />
                          Edit
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link href={`/projects/${project.id}`} target="_blank">
                          <ExternalLink className="mr-2 h-4 w-4" />
                          View Live
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleDelete(project.id)} className="text-destructive">
                        <Trash2 className="mr-2 h-4 w-4" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>

                <Badge variant="secondary" className="mb-3">
                  {project.category.replace("-", " ")}
                </Badge>

                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <span>{new Date(project.createdAt).toLocaleDateString()}</span>
                  <div className="flex items-center gap-1">
                    <Eye className="h-3 w-3" />
                    {project.views}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <Card className="bg-card border-border">
            <CardContent className="p-12 text-center">
              <FolderOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">No projects found</h3>
              <p className="text-muted-foreground mb-4">
                {searchTerm ? "Try adjusting your search terms" : "Get started by creating your first project"}
              </p>
              <Button asChild>
                <Link href="/admin/projects/new">
                  <Plus className="mr-2 h-4 w-4" />
                  Create Project
                </Link>
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </AdminLayout>
  )
}
