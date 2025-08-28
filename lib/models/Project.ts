export interface Project {
  _id?: string
  title: string
  description: string
  shortDescription: string
  category: "web-design" | "mobile-design" | "branding"
  images: string[]
  featuredImage: string
  technologies: string[]
  liveUrl?: string
  designUrl?: string
  githubUrl?: string

  // Case study fields
  duration: string
  role: string
  team: string
  tools: string[]
  context: string
  problemStatement: string
  goals: string[]
  targetUsers: string
  designProcess: {
    research?: string
    define?: string
    ideation?: string
    wireframes?: string
    visualDesign?: string
    testing?: string
  }
  finalSolution: string
  outcome: string
  reflection: string
  nextSteps?: string

  status: "draft" | "published"
  featured: boolean
  createdAt: Date
  updatedAt: Date
}

export interface CreateProjectData {
  title: string
  description: string
  shortDescription: string
  category: Project["category"]
  images?: string[]
  featuredImage: string
  technologies: string[]
  liveUrl?: string
  designUrl?: string
  githubUrl?: string
  duration: string
  role: string
  team: string
  tools: string[]
  context: string
  problemStatement: string
  goals: string[]
  targetUsers: string
  designProcess: Project["designProcess"]
  finalSolution: string
  outcome: string
  reflection: string
  nextSteps?: string
  status?: "draft" | "published"
  featured?: boolean
}
