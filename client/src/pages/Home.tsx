import Hero from "@/components/Hero";
import ServiceCard from "@/components/ServiceCard";
import { Button } from "@/components/ui/button";
import { Code2, Cog, Users, Database, Shield, Zap } from "lucide-react";
import { Link } from "wouter";

export default function Home() {
  const services = [
    {
      icon: Code2,
      title: "Custom Development",
      description: "Build tailored solutions that perfectly fit your business needs with our expert development team.",
    },
    {
      icon: Cog,
      title: "System Integration",
      description: "Seamlessly integrate your existing systems and platforms for improved efficiency and data flow.",
    },
    {
      icon: Users,
      title: "Staff Augmentation",
      description: "Scale your team with our experienced consultants and developers on-demand.",
    },
    {
      icon: Database,
      title: "Data Solutions",
      description: "Optimize your data architecture and implement robust data management strategies.",
    },
    {
      icon: Shield,
      title: "Security Consulting",
      description: "Protect your business with comprehensive security audits and implementation.",
    },
    {
      icon: Zap,
      title: "Process Automation",
      description: "Streamline operations and reduce costs through intelligent automation solutions.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Hero />

      <section className="py-20 bg-card">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight" data-testid="text-services-title">
              Our Services
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="text-services-description">
              Comprehensive technology consulting services to help your business thrive in the digital landscape.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <ServiceCard key={service.title} {...service} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight" data-testid="text-why-title">
                Why Choose Us
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                We bring years of expertise in enterprise technology solutions, helping businesses of all sizes achieve their digital transformation goals.
              </p>
              
              <div className="space-y-4 pt-4">
                <div className="flex gap-4">
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Users className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1" data-testid="text-feature-1-title">Expert Team</h3>
                    <p className="text-muted-foreground">Highly skilled consultants with proven track records in enterprise solutions.</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Zap className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1" data-testid="text-feature-2-title">Fast Delivery</h3>
                    <p className="text-muted-foreground">Agile methodologies ensure rapid implementation and quick time-to-value.</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Shield className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1" data-testid="text-feature-3-title">Secure Solutions</h3>
                    <p className="text-muted-foreground">Enterprise-grade security practices built into every solution we deliver.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&h=600&fit=crop"
                alt="Team meeting"
                className="rounded-2xl shadow-xl w-full object-cover"
                data-testid="img-why-choose"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-8">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight" data-testid="text-cta-title">
            Ready to Transform Your Business?
          </h2>
          <p className="text-lg opacity-90" data-testid="text-cta-description">
            Let's discuss how our consulting services can help you achieve your technology goals.
          </p>
          <div className="flex flex-wrap gap-4 justify-center pt-4">
            <Link href="/contact">
              <a>
                <Button size="lg" variant="secondary" data-testid="button-cta-contact">
                  Contact Us Today
                </Button>
              </a>
            </Link>
            <Link href="/services">
              <a>
                <Button size="lg" variant="outline" className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10" data-testid="button-cta-services">
                  View All Services
                </Button>
              </a>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
