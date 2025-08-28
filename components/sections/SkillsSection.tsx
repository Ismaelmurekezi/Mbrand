import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Image from "next/image"

export function SkillsSection() {
  const skillCategories = [
    {
      title: "Design Tools",
      skills: [
        { name: "Photoshop", icon: "/adobe-photoshop-logo.png", level: 90 },
        { name: "Illustrator", icon: "/adobe-illustrator-logo.png", level: 85 },
        { name: "InDesign", icon: "/adobe-indesign-logo.png", level: 80 },
        { name: "Figma", icon: "/figma-logo.png", level: 95 },
      ],
    },
    {
      title: "Development",
      skills: [
        { name: "HTML/CSS", icon: "/html-css-logo.png", level: 95 },
        { name: "JavaScript", icon: "/javascript-logo.png", level: 90 },
        { name: "React", icon: "/react-logo.png", level: 85 },
        { name: "Node.js", icon: "/nodejs-logo.png", level: 80 },
      ],
    },
  ]

  return (
    <section id="skills" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="text-foreground">MY</span> <span className="text-primary">SKILLS</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty">
            A comprehensive set of design and development skills to bring your ideas to life.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <Card key={categoryIndex} className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-xl text-foreground">{category.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex} className="flex items-center gap-4">
                      <div className="w-10 h-10 relative flex-shrink-0">
                        <Image
                          src={skill.icon || "/placeholder.svg"}
                          alt={skill.name}
                          fill
                          className="object-contain"
                        />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-foreground font-medium">{skill.name}</span>
                          <span className="text-primary text-sm">{skill.level}%</span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-2">
                          <div
                            className="bg-primary h-2 rounded-full transition-all duration-1000"
                            style={{ width: `${skill.level}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
