import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Monitor, Smartphone, Palette } from "lucide-react"

export function ServicesSection() {
  const services = [
    {
      icon: Monitor,
      title: "WEB DESIGN",
      description:
        "I create modern, responsive websites tailored to your brand, ensuring seamless user experience across all devices.",
    },
    {
      icon: Smartphone,
      title: "MOBILE DESIGN",
      description:
        "I design intuitive mobile applications that provide exceptional user experiences and drive engagement.",
    },
    {
      icon: Palette,
      title: "BRANDING",
      description:
        "I develop comprehensive brand identities that communicate your values and resonate with your target audience.",
    },
  ]

  return (
    <section id="services" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="text-foreground">WHAT I</span> <span className="text-primary">OFFER</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty">
            Comprehensive design services to help your business stand out and succeed in the digital world.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card
              key={index}
              className="group hover:border-primary/50 transition-all duration-300 bg-card border-border"
            >
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                  <service.icon className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="text-xl font-bold text-foreground">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-center leading-relaxed text-pretty">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
