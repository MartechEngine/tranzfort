import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Truck, Mountain, Factory, Route, Building, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const Services = () => {
  const services = [
    {
      icon: Truck,
      title: "Full Truckload (FTL) Transport",
      description: "Dedicated trucks for large-volume shipments with nationwide coverage and TSM tracking.",
      features: [
        "20-40 tons capacity vehicles",
        "Nationwide coverage across 20+ states",
        "Real-time TSM tracking",
        "Optimized route planning",
        "Dedicated fleet assignment",
      ],
      industries: ["Mining", "Construction", "Manufacturing"],
      stats: "98% on-time delivery rate",
    },
    {
      icon: Mountain,
      title: "Mining & Raw Material Logistics",
      description: "Heavy-haul expertise for ores, aggregates, and explosives with certified safety protocols.",
      features: [
        "Reinforced heavy-duty vehicles",
        "DGMS safety compliance",
        "Rapid site-to-site transfers",
        "Rugged terrain expertise",
        "24/7 operations capability",
      ],
      industries: ["Coal Mining", "Iron Ore", "Aggregate"],
      stats: "10M+ tons moved annually",
    },
    {
      icon: Factory,
      title: "Industrial Contract Logistics",
      description: "Long-term dedicated support with customized fleets and performance SLAs.",
      features: [
        "Customized fleet solutions",
        "Predictive scheduling",
        "Performance SLAs",
        "Monthly analytics reports",
        "Dedicated account management",
      ],
      industries: ["Manufacturing", "Steel", "Cement"],
      stats: "25% cost reduction average",
    },
    {
      icon: Route,
      title: "Smart Route & Load Optimization",
      description: "Tech-driven efficiency with AI route planning and load balancing.",
      features: [
        "AI-powered route planning",
        "Dynamic load balancing",
        "Eco-friendly routing",
        "Traffic pattern analysis",
        "Fuel consumption optimization",
      ],
      industries: ["All Industries"],
      stats: "Up to 15% cost savings",
    },
    {
      icon: Building,
      title: "Enterprise Client Services",
      description: "Holistic partnerships with analytics dashboards and API integrations.",
      features: [
        "Custom analytics dashboards",
        "API integrations with ERP",
        "VIP support channels",
        "Quarterly business reviews",
        "Scalable capacity management",
      ],
      industries: ["Large Enterprises", "Multinationals"],
      stats: "500+ enterprise clients",
    },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative pt-20 pb-16 bg-gradient-to-br from-navy via-primary to-primary-light text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjA1IiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-30"></div>
        
        <div className="container mx-auto container-padding relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in-up">
              Tailored Logistics Solutions
            </h1>
            <p className="text-xl text-gray-100 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              Comprehensive services designed for unmatched efficiency and reliability
            </p>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="section-padding bg-background">
        <div className="container mx-auto container-padding">
          <div className="max-w-4xl mx-auto text-center animate-fade-in-up">
            <p className="text-lg text-muted-foreground">
              At TranZfort, our services are designed to meet the diverse needs of India's industries, combining 
              robust infrastructure with digital intelligence. Whether you're handling bulk commodities or 
              time-sensitive deliveries, we provide end-to-end solutions backed by our TSM platform.
            </p>
          </div>
        </div>
      </section>

      {/* Services Detail */}
      <section className="section-padding bg-secondary/50">
        <div className="container mx-auto container-padding">
          <div className="space-y-16">
            {services.map((service, index) => (
              <div key={index} className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:grid-flow-dense' : ''}`}>
                <div className={`animate-fade-in-up ${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                  <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                    <service.icon className="text-primary" size={32} />
                  </div>
                  <h2 className="text-3xl font-bold mb-4 text-navy">{service.title}</h2>
                  <p className="text-lg text-muted-foreground mb-6">{service.description}</p>
                  
                  <div className="space-y-3 mb-6">
                    {service.features.map((feature, fIndex) => (
                      <div key={fIndex} className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-accent flex-shrink-0"></div>
                        <span className="text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center gap-4 text-sm">
                    <div className="px-4 py-2 bg-primary/10 rounded-full">
                      <span className="text-primary font-semibold">{service.stats}</span>
                    </div>
                  </div>
                </div>

                <Card className={`hover-lift animate-fade-in-up ${index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}`} style={{ animationDelay: "0.2s" }}>
                  <CardContent className="p-8">
                    <h3 className="text-xl font-bold mb-4 text-navy">Ideal For</h3>
                    <div className="space-y-3 mb-6">
                      {service.industries.map((industry, iIndex) => (
                        <div key={iIndex} className="px-4 py-2 bg-secondary rounded-lg">
                          <span className="font-medium text-navy">{industry}</span>
                        </div>
                      ))}
                    </div>
                    
                    <div className="pt-6 border-t">
                      <h4 className="font-semibold mb-3 text-navy">Why Choose This Service?</h4>
                      <ul className="space-y-2 text-sm text-muted-foreground">
                        <li>✓ TSM-integrated tracking and analytics</li>
                        <li>✓ Dedicated account management</li>
                        <li>✓ Flexible capacity scaling</li>
                        <li>✓ Transparent pricing with no hidden fees</li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-br from-primary to-primary-light text-white">
        <div className="container mx-auto container-padding text-center">
          <h2 className="text-4xl font-bold mb-6 animate-fade-in-up">
            Ready to Optimize Your Logistics?
          </h2>
          <p className="text-xl mb-8 text-gray-100 max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            Get a customized quote tailored to your specific business needs
          </p>
          <Link to="/contact">
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-white animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
              Get a Custom Quote <ArrowRight className="ml-2" size={18} />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Services;
