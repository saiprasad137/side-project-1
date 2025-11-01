import { Card, CardContent } from "@/components/ui/card";
import { Award, Target, Users, Heart } from "lucide-react";
import aboutImage from "@assets/stock_images/modern_technology_wo_562d447e.jpg";

export default function About() {
  const values = [
    {
      icon: Target,
      title: "Mission-Driven",
      description: "We're committed to delivering exceptional value and helping our clients achieve their technology goals.",
    },
    {
      icon: Users,
      title: "Client-Focused",
      description: "Your success is our success. We work as an extension of your team to ensure the best outcomes.",
    },
    {
      icon: Award,
      title: "Excellence",
      description: "We maintain the highest standards of quality in everything we do, from code to communication.",
    },
    {
      icon: Heart,
      title: "Integrity",
      description: "Transparency, honesty, and ethical practices are at the core of our business relationships.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <section className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight" data-testid="text-about-title">
                About Trans Atlantic Consulting Services
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed" data-testid="text-about-description">
                We are a team of passionate technology consultants dedicated to helping businesses leverage modern technology to achieve their goals. With years of experience in enterprise solutions, we bring expertise, innovation, and a client-first approach to every project.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Our team specializes in custom development, system integration, and technology consulting across various platforms. We believe in building long-term partnerships with our clients and delivering solutions that drive real business value.
              </p>
            </div>
            <div>
              <img
                src={aboutImage}
                alt="Our team at work"
                className="rounded-2xl shadow-xl w-full object-cover"
                data-testid="img-about"
              />
            </div>
          </div>

          <div className="space-y-12">
            <div className="text-center space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight" data-testid="text-values-title">
                Our Values
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                The principles that guide everything we do.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {values.map((value) => (
                <Card key={value.title} className="hover-elevate transition-all duration-300" data-testid={`card-value-${value.title.toLowerCase().replace(/\s+/g, '-')}`}>
                  <CardContent className="pt-6">
                    <div className="flex gap-4">
                      <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <value.icon className="h-6 w-6 text-primary" />
                      </div>
                      <div className="space-y-2">
                        <h3 className="text-xl font-semibold">{value.title}</h3>
                        <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-card">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-4xl md:text-5xl font-bold text-primary" data-testid="text-stat-years">10+</div>
              <div className="text-lg text-muted-foreground">Years Experience</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl md:text-5xl font-bold text-primary" data-testid="text-stat-projects">200+</div>
              <div className="text-lg text-muted-foreground">Projects Delivered</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl md:text-5xl font-bold text-primary" data-testid="text-stat-clients">50+</div>
              <div className="text-lg text-muted-foreground">Happy Clients</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
