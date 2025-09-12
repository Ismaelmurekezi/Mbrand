import { Card } from "@/components/ui/card"
import Image from "next/image"

export function AboutSection() {
  return (
    <section id="about" className="py-20 bg-card/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              <span className="text-foreground">ABOUT</span> <span className="text-primary">ME</span>
            </h2>

            <h3 className="text-xl md:text-2xl font-semibold mb-4 text-primary">I'M MUREKEZI Ismael,</h3>
            <h4 className="text-lg md:text-xl text-muted-foreground mb-6">UI/UX, Graphic Designer</h4>

            <p className="text-muted-foreground leading-relaxed mb-8 text-pretty">
              Software Engineer with a passion for crafting engaging digital experiences through intuitive UX/UI design
              and robust server-side solutions. Since 2020, I've been lucky to work with a variety of businesses, and
              have learned something new from every single one of them. Eager to grow by contributing to innovative
              projects and expand my knowledge in the dynamic world of Software engineering.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <h5 className="font-semibold text-foreground mb-2">Location</h5>
                <p className="text-muted-foreground">Kigali, Rwanda</p>
              </div>
              <div>
                <h5 className="font-semibold text-foreground mb-2">Experience</h5>
                <p className="text-muted-foreground">4+ Years</p>
              </div>
            </div>
          </div>

          <div className="flex justify-center">
            <Card className="p-8 bg-card border-border">
              <div className="relative w-80 h-80 mx-auto">
                <Image
                  src="/professional-headshot-of-ui-ux-designer.JPG"
                  alt="Murekezi Ismael"
                  fill
                  className="rounded-lg object-cover"
                />
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
