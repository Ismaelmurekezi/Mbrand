"use client"

import { ProjectsGrid } from "@/components/projects/ProjectsGrid"
import { ProjectsHero } from "@/components/projects/ProjectsHero"
import { Navigation } from "@/components/Navigation"
import { Footer } from "@/components/Footer"
import CVChatbot from "@/components/ai/CVChatbot"

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <main className="pt-16">
        <ProjectsHero />
        <ProjectsGrid />
      </main>
      <Footer />
      <CVChatbot />
    </div>
  )
}
