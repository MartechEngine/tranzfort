import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Truck, MapPin, Gauge, Shield, Wrench, Leaf, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const Fleet = () => {
  const trucks = [
    {
      name: "TATA Prima",
      type: "Multi-Axle Heavy Duty",
      capacity: "25-40 tons",
      features: ["GPS Enabled", "Euro VI Compliant", "High Payload Capacity", "Long Haul Optimized"],
      idealFor: "Cement, Steel, Mining",
    },
    {
      name: "Ashok Leyland Boss",
      type: "Rigid Trucks",
      capacity: "10-20 tons",
      features: ["City Navigation", "Fuel Efficient", "GPS Tracking", "Quick Turnaround"],
      idealFor: "FMCG, Industrial Goods",
    },
    {
      name: "BharatBenz",
      type: "Tippers for Mining",
      capacity: "30+ tons",
      features: ["Reinforced Body", "All-Terrain", "High Ground Clearance", "Dust Protection"],
      idealFor: "Mining, Raw Materials",
    },
  ];

  const features = [
    {
      icon: MapPin,
      title: "GPS Integration",
      description: "Dual GPS systems (vehicle-mounted and app-based) for seamless TSM syncing with geo-fencing and anti-theft alerts",
    },
    {
      icon: Gauge,
      title: "Performance Monitoring",
      description: "Real-time tracking of fuel consumption, idle time, and route efficiency through advanced analytics",
    },
    {
      icon: Wrench,
      title: "Proactive Maintenance",
      description: "95% uptime through rigorous scheduled checks and predictive maintenance monitoring",
    },
    {
      icon: Shield,
      title: "Safety First",
      description: "All vehicles equipped with safety features, emergency kits, and driver safety training certifications",
    },
    {
      icon: Leaf,
      title: "Eco-Friendly",
      description: "Euro VI-compliant engines with fuel-efficient designs and idle-time reduction via analytics",
    },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative pt-20 pb-16 bg-gradient-to-br from-navy via-primary to-primary-light text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48Y2lyY2xlIGN4PSI1MCIgY3k9IjUwIiByPSI0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLXdpZHRoPSIyIi8+PC9zdmc+')] opacity-20"></div>
        
        <div className="container mx-auto container-padding relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in-up">
              A Fleet Engineered for Reliability
            </h1>
            <p className="text-xl text-gray-100 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              State-of-the-art vehicles optimized for heavy-duty performance and integrated with TSM for smart operations
            </p>
          </div>
        </div>
      </section>

      {/* Fleet Stats */}
      <section className="section-padding bg-background">
        <div className="container mx-auto container-padding">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            {[
              { stat: "200+", label: "Modern Vehicles" },
              { stat: "95%", label: "Fleet Uptime" },
              { stat: "100%", label: "GPS Tracked" },
              { stat: "24/7", label: "Operations" },
            ].map((item, index) => (
              <Card key={index} className="hover-lift animate-scale-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <CardContent className="p-6 text-center">
                  <div className="text-4xl font-bold text-primary mb-2">{item.stat}</div>
                  <div className="text-sm text-muted-foreground">{item.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="max-w-4xl mx-auto text-center animate-fade-in-up">
            <p className="text-lg text-muted-foreground">
              Our state-of-the-art fleet features premium vehicles from TATA, Ashok Leyland, and BharatBenz, 
              all equipped with advanced GPS systems and seamlessly integrated into the TranZfort TSM platform. 
              Every truck undergoes rigorous maintenance and is driven by professionals trained in digital tools, 
              safety protocols, and sustainable practices.
            </p>
          </div>
        </div>
      </section>

      {/* Major Truck Types */}
      <section className="section-padding bg-secondary/50">
        <div className="container mx-auto container-padding">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-navy">Major Truck Types</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Diverse fleet to meet every logistics requirement
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {trucks.map((truck, index) => (
              <Card key={index} className="hover-lift hover-glow animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <CardContent className="p-8">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                    <Truck className="text-primary" size={32} />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-center mb-2 text-navy">{truck.name}</h3>
                  <p className="text-center text-sm text-muted-foreground mb-4">{truck.type}</p>
                  
                  <div className="text-center mb-6">
                    <div className="inline-block px-4 py-2 bg-accent/10 rounded-full">
                      <span className="font-semibold text-accent">{truck.capacity}</span>
                    </div>
                  </div>

                  <div className="space-y-2 mb-6">
                    {truck.features.map((feature, fIndex) => (
                      <div key={fIndex} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0"></div>
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-6 border-t text-center">
                    <p className="text-sm text-muted-foreground mb-1">Ideal For:</p>
                    <p className="font-semibold text-navy">{truck.idealFor}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Load Capacities */}
      <section className="section-padding bg-background">
        <div className="container mx-auto container-padding">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12 animate-fade-in-up">
              <h2 className="text-4xl font-bold mb-4 text-navy">Flexible Load Capacities</h2>
              <p className="text-lg text-muted-foreground">
                From light hauls to oversized loads, with multiple configuration options
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              {[
                { range: "10-20 tons", type: "Light Hauls", config: "Rigid trucks, open/closed body" },
                { range: "20-40 tons", type: "Standard Loads", config: "Multi-axle, bulk carriers" },
                { range: "40-50+ tons", type: "Heavy Hauls", config: "Specialized trailers, oversized" },
              ].map((item, index) => (
                <Card key={index} className="hover-lift animate-scale-in" style={{ animationDelay: `${index * 0.1}s` }}>
                  <CardContent className="p-6 text-center">
                    <div className="text-3xl font-bold text-primary mb-2">{item.range}</div>
                    <div className="font-semibold text-navy mb-2">{item.type}</div>
                    <div className="text-sm text-muted-foreground">{item.config}</div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="text-center text-muted-foreground animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
              <p className="mb-4">
                We also offer specialized configurations including refrigerated vehicles for temperature-sensitive 
                goods, open-body trucks for construction materials, and custom-fitted vehicles for machinery transport.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Fleet Features */}
      <section className="section-padding bg-navy text-white">
        <div className="container mx-auto container-padding">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Fleet Advantages</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Technology and maintenance excellence for maximum reliability
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-4 animate-float" style={{ animationDelay: `${index * 0.3}s` }}>
                  <feature.icon className="text-accent" size={32} />
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sustainability */}
      <section className="section-padding bg-secondary/50">
        <div className="container mx-auto container-padding">
          <div className="max-w-4xl mx-auto text-center">
            <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-6 animate-scale-in">
              <Leaf className="text-accent" size={32} />
            </div>
            <h2 className="text-4xl font-bold mb-6 text-navy animate-fade-in-up">
              Committed to Sustainability
            </h2>
            <div className="text-lg text-muted-foreground space-y-4 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              <p>
                At TranZfort, we're committed to reducing our environmental footprint. Our fleet modernization 
                program prioritizes Euro VI-compliant engines that significantly reduce emissions while 
                maintaining superior performance.
              </p>
              <p>
                Through TSM's advanced analytics, we optimize routes to minimize fuel consumption and reduce 
                idle time. Our fuel-efficient driving training programs help drivers adopt eco-friendly 
                practices, resulting in measurable reductions in our carbon footprint.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-gradient-to-br from-primary to-primary-light text-white">
        <div className="container mx-auto container-padding text-center">
          <h2 className="text-4xl font-bold mb-6 animate-fade-in-up">
            Experience Our Fleet Excellence
          </h2>
          <p className="text-xl mb-8 text-gray-100 max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            See how our modern fleet can optimize your logistics operations
          </p>
          <Link to="/contact">
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-white animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
              Request Fleet Demo <ArrowRight className="ml-2" size={18} />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Fleet;
