import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ExternalLink, Eye } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export function WorkSection() {
  const projects = [
    {
      title: "E-commerce Platform",
      category: "Web Design",
      image: "/modern-ecommerce-website.png",
      description: "Modern e-commerce platform with intuitive user experience and seamless checkout process.",
      liveUrl: "#",
      designUrl: "#",
    },
    {
      title: "Mobile Banking App",
      category: "Mobile Design",
      image: "/mobile-banking-app.png",
      description: "Secure and user-friendly mobile banking application with clean interface design.",
      liveUrl: "#",
      designUrl: "#",
    },
    {
      title: "Brand Identity System",
      category: "Branding",
      image: "/brand-identity-design-system.png",
      description: "Complete brand identity system including logo, colors, typography, and guidelines.",
      liveUrl: "#",
      designUrl: "#",
    },
  ]

  return (
    <section className="py-20 bg-card/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="text-foreground">MY</span> <span className="text-primary">WORK</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty">
            A showcase of my recent projects and design solutions that have helped businesses achieve their goals.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="group overflow-hidden bg-card border-border hover:border-primary/50 transition-all duration-300"
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2">
                  <Button size="sm" variant="secondary">
                    <ExternalLink className="w-4 h-4 mr-1" />
                    Live Demo
                  </Button>
                  <Button size="sm" variant="outline">
                    <Eye className="w-4 h-4 mr-1" />
                    View Design
                  </Button>
                </div>
              </div>
              <CardContent className="p-6">
                <div className="text-sm text-primary font-medium mb-2">{project.category}</div>
                <h3 className="text-xl font-semibold text-foreground mb-2">{project.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed text-pretty">{project.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button asChild size="lg">
            <Link href="/projects">
              More Projects
              <ExternalLink className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
