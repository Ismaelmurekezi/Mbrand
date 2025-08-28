import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { GraduationCap, Award } from "lucide-react"

export function EducationSection() {
  const education = [
    {
      program: "Computer and Software Engineering - CSE",
      organization: "University of Rwanda",
      period: "April 2021 - October 2025",
      type: "degree",
    },
    {
      program: "Google UX Design",
      organization: "Coursera",
      period: "April 2023 - June 2023",
      type: "certificate",
    },
    {
      program: "UI/UX Program",
      organization: "Solvit Africa",
      period: "June 2025 - September 2025",
      type: "certificate",
    },
  ]

  return (
    <section className="py-20 bg-card/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="text-foreground">EDUCATION &</span> <span className="text-primary">CERTIFICATE</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty">
            Continuous learning and professional development to stay current with industry trends.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {education.map((item, index) => (
            <Card key={index} className="bg-card border-border hover:border-primary/50 transition-all duration-300">
              <CardHeader className="pb-4">
                <div className="flex items-center gap-3 mb-2">
                  {item.type === "degree" ? (
                    <GraduationCap className="w-6 h-6 text-primary" />
                  ) : (
                    <Award className="w-6 h-6 text-primary" />
                  )}
                  <span className="text-sm text-primary font-medium uppercase">{item.type}</span>
                </div>
                <CardTitle className="text-lg text-foreground leading-tight text-balance">{item.program}</CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <p className="text-muted-foreground font-medium mb-2">{item.organization}</p>
                <p className="text-sm text-muted-foreground">{item.period}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
