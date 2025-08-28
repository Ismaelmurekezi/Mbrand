import { BlogGrid } from "@/components/blog/BlogGrid"
import { BlogHero } from "@/components/blog/BlogHero"
import { Navigation } from "@/components/Navigation"
import { Footer } from "@/components/Footer"
import CVChatbot from "@/components/ai/CVChatbot"

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <main className="pt-16">
        <BlogHero />
        <BlogGrid />
      </main>
      <Footer />
      <CVChatbot />
    </div>
  )
}
