import { HeroSection } from "@/components/sections/HeroSection"
import { AboutSection } from "@/components/sections/AboutSection"
import { YouTubeSection } from "@/components/sections/YouTubeSection"
import { ServicesSection } from "@/components/sections/ServicesSection"
import { WorkSection } from "@/components/sections/WorkSection"
import { SkillsSection } from "@/components/sections/SkillsSection"
import { EducationSection } from "@/components/sections/EducationSection"
import { ContactSection } from "@/components/sections/ContactSection"
import { Navigation } from "@/components/Navigation"
import { Footer } from "@/components/Footer"
import CVChatbot from "@/components/ai/CVChatbot"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <main>
        <HeroSection />
        <AboutSection />
        <YouTubeSection />
        <ServicesSection />
        <WorkSection />
        <SkillsSection />
        <EducationSection />
        <ContactSection />
      </main>
      <Footer />
      <CVChatbot />
    </div>
  )
}
