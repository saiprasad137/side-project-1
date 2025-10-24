import ServiceCard from "@/components/ServiceCard";
import { Code2, Cog, Users, Database, Shield, Zap, GitBranch, Cloud, LineChart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import servicesImage from "@assets/stock_images/consulting_services__51d6345a.jpg";

export default function Services() {
  const mainServices = [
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
    {
      icon: GitBranch,
      title: "DevOps Services",
      description: "Implement CI/CD pipelines and modern DevOps practices for faster delivery.",
    },
    {
      icon: Cloud,
      title: "Cloud Migration",
      description: "Migrate your infrastructure to the cloud with minimal disruption and maximum efficiency.",
    },
    {
      icon: LineChart,
      title: "Analytics & BI",
      description: "Transform your data into actionable insights with advanced analytics solutions.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <section className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight" data-testid="text-services-hero-title">
                Professional Consulting Services
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed" data-testid="text-services-hero-description">
                From custom development to cloud migration, we offer comprehensive technology consulting services to meet all your business needs.
              </p>
              <Link href="/contact">
                <a>
                  <Button size="lg" data-testid="button-services-contact">
                    Get Started
                  </Button>
                </a>
              </Link>
            </div>
            <div>
              <img
                src={servicesImage}
                alt="Consulting services"
                className="rounded-2xl shadow-xl w-full object-cover"
                data-testid="img-services-hero"
              />
            </div>
          </div>

          <div className="space-y-12">
            <div className="text-center space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight" data-testid="text-all-services-title">
                All Services
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Explore our full range of consulting services designed to drive your business forward.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mainServices.map((service) => (
                <ServiceCard key={service.title} {...service} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-card">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-8">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight" data-testid="text-services-cta-title">
            Need a Custom Solution?
          </h2>
          <p className="text-lg text-muted-foreground">
            Don't see exactly what you're looking for? We specialize in creating custom solutions tailored to your unique business requirements.
          </p>
          <Link href="/contact">
            <a>
              <Button size="lg" data-testid="button-custom-solution">
                Discuss Your Project
              </Button>
            </a>
          </Link>
        </div>
      </section>
    </div>
  );
}
