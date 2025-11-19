import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Building2, Mountain, Factory, Package, ShoppingCart, Wheat, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const Industries = () => {
  const industries = [
    {
      icon: Building2,
      title: "Cement & Construction Materials",
      description: "Handling high-volume, dust-prone loads with specialized dust-control measures and just-in-time delivery protocols.",
      features: [
        "Dust-control equipped vehicles",
        "High-volume capacity (20-40 tons)",
        "Just-in-time delivery scheduling",
        "Multi-plant coordination",
        "Seasonal demand scaling",
      ],
      stat: "25% delay reduction",
      clients: "50+ cement manufacturers",
    },
    {
      icon: Mountain,
      title: "Coal & Mining",
      description: "Rugged transport for bulk materials with comprehensive safety audits and hazardous goods compliance.",
      features: [
        "Heavy-duty vehicles for mines",
        "DGMS safety compliance",
        "Hazardous goods certification",
        "24/7 mining site operations",
        "Real-time load monitoring",
      ],
      stat: "10M+ tons annually",
      clients: "Major mining corporations",
    },
    {
      icon: Factory,
      title: "Steel & Metal Manufacturing",
      description: "Temperature-controlled and secure hauling to prevent damage with specialized loading equipment.",
      features: [
        "Reinforced vehicles for heavy loads",
        "Secure tie-down systems",
        "Temperature monitoring",
        "Damage-prevention protocols",
        "Express delivery options",
      ],
      stat: "99% damage-free",
      clients: "Leading steel manufacturers",
    },
    {
      icon: Package,
      title: "Industrial Goods",
      description: "Flexible contracts for machinery and parts with customized routing and white-glove handling.",
      features: [
        "Machinery transport expertise",
        "Custom crating solutions",
        "Multi-stop routing",
        "Installation coordination",
        "Insurance coverage options",
      ],
      stat: "20% fuel savings",
      clients: "100+ industrial suppliers",
    },
    {
      icon: ShoppingCart,
      title: "FMCG & Retail Distribution",
      description: "Speedy, traceable shipments for perishables with temperature control and zero-stockout delivery.",
      features: [
        "Fast-track delivery options",
        "Temperature-controlled vehicles",
        "Multi-drop efficiency",
        "Inventory synchronization",
        "Peak season scalability",
      ],
      stat: "24/7 tracking",
      clients: "Regional FMCG distributors",
    },
    {
      icon: Wheat,
      title: "Agriculture & Bulk Commodities",
      description: "Seasonal surge handling with weather-adaptive planning and grain-safe vehicle specifications.",
      features: [
        "Grain-safe vehicle interiors",
        "Weather-adaptive scheduling",
        "Harvest season surge capacity",
        "Mandi-to-warehouse networks",
        "Bulk commodity expertise",
      ],
      stat: "Scalable surge capacity",
      clients: "Agricultural cooperatives",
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
              Trusted Across India's Key Sectors
            </h1>
            <p className="text-xl text-gray-100 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              Expertise across India's key sectors backed by 60+ years of experience and cutting-edge tech
            </p>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="section-padding bg-background">
        <div className="container mx-auto container-padding">
          <div className="max-w-4xl mx-auto text-center animate-fade-in-up">
            <p className="text-lg text-muted-foreground mb-8">
              TranZfort delivers specialized logistics that address industry-specific pain points, backed by proven 
              stats like 98% on-time delivery rates and 500+ satisfied clients. Our solutions ensure compliance, 
              scalability, and reliability.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { stat: "98%", label: "On-Time Delivery" },
                { stat: "500+", label: "Satisfied Clients" },
                { stat: "20+", label: "States Covered" },
                { stat: "60+", label: "Years Experience" },
              ].map((item, index) => (
                <Card key={index} className="animate-scale-in" style={{ animationDelay: `${index * 0.1}s` }}>
                  <CardContent className="p-6 text-center">
                    <div className="text-3xl font-bold text-primary mb-2">{item.stat}</div>
                    <div className="text-sm text-muted-foreground">{item.label}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="section-padding bg-secondary/50">
        <div className="container mx-auto container-padding">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {industries.map((industry, index) => (
              <Card key={index} className="hover-lift hover-glow group animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <CardContent className="p-8">
                  <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
                    <industry.icon className="text-primary group-hover:text-white transition-colors" size={32} />
                  </div>
                  
                  <h2 className="text-2xl font-bold mb-3 text-navy group-hover:text-primary transition-colors">
                    {industry.title}
                  </h2>
                  
                  <p className="text-muted-foreground mb-6">{industry.description}</p>
                  
                  <div className="space-y-2 mb-6">
                    {industry.features.map((feature, fIndex) => (
                      <div key={fIndex} className="flex items-center gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0"></div>
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-6 border-t space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Performance:</span>
                      <span className="font-semibold text-primary">{industry.stat}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Serving:</span>
                      <span className="font-semibold text-navy">{industry.clients}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Industry-Specific Expertise Matters */}
      <section className="section-padding bg-background">
        <div className="container mx-auto container-padding">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6 text-navy animate-fade-in-up">
              Why Industry-Specific Expertise Matters
            </h2>
            <p className="text-lg text-muted-foreground mb-12 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              At TranZfort, we deeply understand the distinct demands of each sector - from the heavy-duty requirements 
              of bulk hauling to the precision needed for just-in-time deliveries. Our dedicated fleets, skilled 
              drivers, and TSM-integrated tracking deliver reliability from origin to destination.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  title: "Compliance Expertise",
                  description: "Navigate complex regulations with certified compliance in safety, environmental, and transport laws",
                },
                {
                  title: "Scalable Solutions",
                  description: "Handle seasonal fluctuations and sudden demand spikes with flexible capacity management",
                },
                {
                  title: "Supply Chain Integration",
                  description: "Seamlessly integrate with your existing processes through TSM's API capabilities",
                },
              ].map((item, index) => (
                <Card key={index} className="hover-lift animate-scale-in" style={{ animationDelay: `${index * 0.1}s` }}>
                  <CardContent className="p-6 text-center">
                    <h3 className="text-xl font-semibold mb-3 text-navy">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-gradient-to-br from-primary to-primary-light text-white">
        <div className="container mx-auto container-padding text-center">
          <h2 className="text-4xl font-bold mb-6 animate-fade-in-up">
            Partner With Industry Experts
          </h2>
          <p className="text-xl mb-8 text-gray-100 max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            Experience logistics solutions tailored to your industry's unique challenges
          </p>
          <Link to="/contact">
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-white animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
              Explore Industry Solutions <ArrowRight className="ml-2" size={18} />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Industries;
