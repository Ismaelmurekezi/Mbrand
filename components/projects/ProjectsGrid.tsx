"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Eye, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

const projects = [
  {
    id: "ecommerce-platform",
    title: "E-commerce Platform",
    category: "web-design",
    shortDescription: "Modern e-commerce platform with intuitive user experience and seamless checkout process.",
    featuredImage: "/modern-ecommerce-website.png",
    technologies: ["React", "Next.js", "Tailwind CSS", "Stripe"],
    liveUrl: "https://example.com",
    designUrl: "https://dribbble.com/example",
    featured: true,
  },
  {
    id: "mobile-banking-app",
    title: "Mobile Banking App",
    category: "mobile-design",
    shortDescription: "Secure and user-friendly mobile banking application with clean interface design.",
    featuredImage: "/mobile-banking-app.png",
    technologies: ["React Native", "TypeScript", "Firebase"],
    liveUrl: "https://example.com",
    designUrl: "https://behance.net/example",
    featured: true,
  },
  {
    id: "brand-identity-system",
    title: "Brand Identity System",
    category: "branding",
    shortDescription: "Complete brand identity system including logo, colors, typography, and guidelines.",
    featuredImage: "/brand-identity-design-system.png",
    technologies: ["Adobe Illustrator", "Figma", "InDesign"],
    liveUrl: "",
    designUrl: "https://behance.net/example",
    featured: false,
  },
  {
    id: "saas-dashboard",
    title: "SaaS Dashboard",
    category: "web-design",
    shortDescription: "Analytics dashboard for SaaS platform with data visualization and user management.",
    featuredImage: "/saas-dashboard-design.png",
    technologies: ["Vue.js", "D3.js", "Node.js"],
    liveUrl: "https://example.com",
    designUrl: "https://dribbble.com/example",
    featured: false,
  },
  {
    id: "fitness-mobile-app",
    title: "Fitness Mobile App",
    category: "mobile-design",
    shortDescription: "Workout tracking app with social features and personalized training plans.",
    featuredImage: "/fitness-mobile-app.png",
    technologies: ["Flutter", "Firebase", "REST API"],
    liveUrl: "",
    designUrl: "https://dribbble.com/example",
    featured: false,
  },
  {
    id: "restaurant-branding",
    title: "Restaurant Branding",
    category: "branding",
    shortDescription: "Complete branding package for upscale restaurant including menu design and signage.",
    featuredImage: "/restaurant-branding-package.png",
    technologies: ["Adobe Creative Suite", "Print Design"],
    liveUrl: "",
    designUrl: "https://behance.net/example",
    featured: false,
  },
]

const categories = [
  { id: "all", label: "All Projects" },
  { id: "web-design", label: "Web Design" },
  { id: "mobile-design", label: "Mobile Design" },
  { id: "branding", label: "Branding" },
]

export function ProjectsGrid() {
  const [activeCategory, setActiveCategory] = useState("all")
  const [projectsList, setProjectsList] = useState(projects)
  const [loading, setLoading] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const [totalProjects, setTotalProjects] = useState(0)
  const projectsPerPage = 6

  useEffect(() => {
    fetchProjects(currentPage)
  }, [currentPage])

  useEffect(() => {
    setCurrentPage(1)
    fetchProjects(1)
  }, [activeCategory])

  const fetchProjects = async (page = 1) => {
    setLoading(true)
    try {
      const skip = (page - 1) * projectsPerPage
      const categoryFilter = activeCategory === "all" ? "" : `&category=${activeCategory}`
      const response = await fetch(`/api/projects?status=published&limit=${projectsPerPage}&skip=${skip}${categoryFilter}`)
      if (response.ok) {
        const data = await response.json()
        setProjectsList(data || [])
        setTotalProjects(data.length || 0)
      }
    } catch (error) {
      console.error('Failed to fetch projects:', error)
    } finally {
      setLoading(false)
    }
  }

  const filteredProjects = projectsList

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

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <Card
              key={project.id}
              className="group overflow-hidden bg-card border-border hover:border-primary/50 transition-all duration-300"
            >
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={project.featuredImage || "/placeholder.svg"}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                {project.featured && (
                  <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">Featured</Badge>
                )}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2">
                  {project.liveUrl && (
                    <Button size="sm" variant="secondary" asChild>
                      <Link href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-4 h-4 mr-1" />
                        Live Demo
                      </Link>
                    </Button>
                  )}
                  {project.designUrl && (
                    <Button size="sm" variant="outline" asChild>
                      <Link href={project.designUrl} target="_blank" rel="noopener noreferrer">
                        <Eye className="w-4 h-4 mr-1" />
                        View Design
                      </Link>
                    </Button>
                  )}
                </div>
              </div>
              <CardContent className="p-6">
                <div className="flex flex-wrap gap-2 mb-3">
                  {project.technologies.slice(0, 3).map((tech) => (
                    <Badge key={tech} variant="secondary" className="text-xs">
                      {tech}
                    </Badge>
                  ))}
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">{project.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4 text-pretty">
                  {project.shortDescription}
                </p>
                <Button asChild variant="ghost" className="p-0 h-auto text-primary hover:text-primary/80">
                  <Link href={`/projects/${project.id}`}>
                    View Case Study
                    <ArrowRight className="ml-1 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Pagination */}
        {totalProjects > projectsPerPage && (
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
              Page {currentPage} of {Math.ceil(totalProjects / projectsPerPage)}
            </span>
            
            <Button
              variant="outline"
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, Math.ceil(totalProjects / projectsPerPage)))}
              disabled={currentPage >= Math.ceil(totalProjects / projectsPerPage) || loading}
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
