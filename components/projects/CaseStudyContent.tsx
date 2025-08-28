import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Github, Eye, ArrowLeft } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

interface Project {
  title: string
  duration: string
  role: string
  team: string
  tools: string[]
  liveUrl?: string
  designUrl?: string
  githubUrl?: string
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
}

interface CaseStudyContentProps {
  project: Project
}

export function CaseStudyContent({ project }: CaseStudyContentProps) {
  return (
    <div className="py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Button variant="ghost" asChild className="mb-8">
          <Link href="/projects">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Projects
          </Link>
        </Button>

        {/* Project Overview */}
        <Card className="mb-8 bg-card border-border">
          <CardHeader>
            <CardTitle className="text-3xl text-foreground mb-4">{project.title}</CardTitle>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Duration</h4>
                  <p className="text-muted-foreground">{project.duration}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Role</h4>
                  <p className="text-muted-foreground">{project.role}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Team</h4>
                  <p className="text-muted-foreground">{project.team}</p>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Tools</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.tools.map((tool) => (
                      <Badge key={tool} variant="secondary">
                        {tool}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div className="flex gap-3">
                  {project.liveUrl && (
                    <Button size="sm" asChild>
                      <Link href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="mr-2 h-4 w-4" />
                        Live Project
                      </Link>
                    </Button>
                  )}
                  {project.designUrl && (
                    <Button size="sm" variant="outline" asChild>
                      <Link href={project.designUrl} target="_blank" rel="noopener noreferrer">
                        <Eye className="mr-2 h-4 w-4" />
                        Design
                      </Link>
                    </Button>
                  )}
                  {project.githubUrl && (
                    <Button size="sm" variant="outline" asChild>
                      <Link href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                        <Github className="mr-2 h-4 w-4" />
                        Code
                      </Link>
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </CardHeader>
        </Card>

        {/* Context & Problem Statement */}
        <Card className="mb-8 bg-card border-border">
          <CardHeader>
            <CardTitle className="text-xl text-foreground">Context & Problem Statement</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="font-semibold text-foreground mb-2">Context</h4>
              <p className="text-muted-foreground leading-relaxed text-pretty">{project.context}</p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-2">Problem Statement</h4>
              <p className="text-muted-foreground leading-relaxed text-pretty">{project.problemStatement}</p>
            </div>
          </CardContent>
        </Card>

        {/* Goals & Target Users */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-xl text-foreground">Goals & Objectives</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {project.goals.map((goal, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <span className="text-muted-foreground">{goal}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-xl text-foreground">Target Users</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed text-pretty">{project.targetUsers}</p>
            </CardContent>
          </Card>
        </div>

        {/* Design Process */}
        <Card className="mb-8 bg-card border-border">
          <CardHeader>
            <CardTitle className="text-xl text-foreground">Design Process</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {Object.entries(project.designProcess).map(
              ([phase, content]) =>
                content && (
                  <div key={phase}>
                    <h4 className="font-semibold text-primary mb-2 capitalize">{phase}</h4>
                    <p className="text-muted-foreground leading-relaxed text-pretty">{content}</p>
                  </div>
                ),
            )}
          </CardContent>
        </Card>

        {/* Final Solution */}
        <Card className="mb-8 bg-card border-border">
          <CardHeader>
            <CardTitle className="text-xl text-foreground">Final Solution</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">{project.finalSolution}</p>
            <div className="relative h-96 rounded-lg overflow-hidden">
              <Image
                src="/project-final-solution-mockup.png"
                alt="Final solution mockup"
                fill
                className="object-cover"
              />
            </div>
          </CardContent>
        </Card>

        {/* Outcome & Reflection */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-xl text-foreground">Outcome & Impact</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed text-pretty">{project.outcome}</p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-xl text-foreground">Reflection & Learnings</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed text-pretty">{project.reflection}</p>
            </CardContent>
          </Card>
        </div>

        {/* Next Steps */}
        {project.nextSteps && (
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-xl text-foreground">Next Steps</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed text-pretty">{project.nextSteps}</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
