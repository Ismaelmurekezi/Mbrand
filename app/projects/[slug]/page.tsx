import { CaseStudyContent } from "@/components/projects/CaseStudyContent"
import { Navigation } from "@/components/Navigation"
import { Footer } from "@/components/Footer"
import { notFound } from "next/navigation"

// Mock data - in real app, this would come from database
const projects = {
  "ecommerce-platform": {
    title: "E-commerce Platform",
    duration: "Jan 2024 – Apr 2024, 16 weeks",
    role: "UI/UX Designer, Frontend Developer",
    team: "Solo project with backend developer collaboration",
    tools: ["Figma", "React", "Next.js", "Tailwind CSS"],
    liveUrl: "https://example.com",
    designUrl: "https://dribbble.com/example",
    githubUrl: "https://github.com/example",
    context:
      "A modern e-commerce platform designed to provide seamless shopping experience for fashion retailers. The project aimed to create an intuitive interface that would increase conversion rates and reduce cart abandonment.",
    problemStatement:
      "Existing e-commerce solutions were either too complex for small retailers or lacked the customization needed for fashion brands. Users were experiencing high cart abandonment rates due to complicated checkout processes.",
    goals: [
      "Reduce cart abandonment by 30%",
      "Improve mobile user experience",
      "Create intuitive product discovery",
      "Streamline checkout process",
    ],
    targetUsers:
      "Fashion-conscious consumers aged 25-40 who value quality and convenience. Primary users are mobile-first shoppers who expect fast, intuitive experiences.",
    designProcess: {
      research:
        "Conducted user interviews with 15 online shoppers, analyzed competitor platforms, and studied e-commerce best practices. Key findings showed users abandon carts due to unexpected costs and complex forms.",
      define:
        "Created user personas and journey maps highlighting pain points in product discovery and checkout. Defined core user needs: quick product comparison, transparent pricing, and secure payment options.",
      ideation:
        "Brainstormed solutions focusing on visual product presentation, simplified navigation, and one-click purchasing. Explored various layout patterns and interaction models.",
      wireframes:
        "Developed low-fidelity wireframes for key user flows including product browsing, filtering, cart management, and checkout process.",
      visualDesign:
        "Created high-fidelity mockups with modern, clean aesthetic. Established design system with consistent typography, color palette, and component library.",
      testing:
        "Conducted usability testing with 8 participants, identifying navigation issues and optimizing the checkout flow based on feedback.",
    },
    finalSolution:
      "A responsive e-commerce platform featuring intuitive product discovery, streamlined checkout, and mobile-optimized experience. Key features include advanced filtering, wishlist functionality, and guest checkout option.",
    outcome:
      "Successfully reduced cart abandonment by 35% and increased mobile conversions by 28%. The platform received positive user feedback for its clean design and ease of use.",
    reflection:
      "This project taught me the importance of user research in driving design decisions. The biggest challenge was balancing feature richness with simplicity, which I solved through iterative testing and refinement.",
    nextSteps:
      "Future improvements include AI-powered product recommendations, social shopping features, and enhanced personalization based on user behavior analytics.",
  },
}

interface PageProps {
  params: { slug: string }
}

export default function ProjectPage({ params }: PageProps) {
  const project = projects[params.slug as keyof typeof projects]

  if (!project) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <main className="pt-16">
        <CaseStudyContent project={project} />
      </main>
      <Footer />
    </div>
  )
}
