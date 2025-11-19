import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Truck, MapPin, BarChart3, Shield, Clock, Star } from "lucide-react";
import { Link } from "react-router-dom";
import StatCounter from "@/components/StatCounter";

const Home = () => {
  const services = [
    {
      icon: Truck,
      title: "Full Truckload Transport",
      description: "Reliable, high-capacity trucks for bulk goods like coal, cement, and steel with optimized routes.",
    },
    {
      icon: MapPin,
      title: "Mining & Raw Materials",
      description: "Specialized heavy-duty vehicles for rugged terrains with certified safety protocols.",
    },
    {
      icon: BarChart3,
      title: "Smart Route Optimization",
      description: "Advanced algorithms to reduce costs and enhance vehicle utilization.",
    },
    {
      icon: Shield,
      title: "Industrial Contract Logistics",
      description: "Dedicated fleet management with transparent reporting and predictable scheduling.",
    },
  ];

  const industries = [
    "Cement & Construction",
    "Coal & Mining",
    "Steel & Metal",
    "Industrial Goods",
    "FMCG & Retail",
    "Agriculture",
  ];

  const features = [
    { icon: MapPin, title: "Live GPS Tracking", desc: "Real-time monitoring" },
    { icon: BarChart3, title: "Analytics Dashboard", desc: "Performance insights" },
    { icon: Clock, title: "24/7 Access", desc: "Client portal" },
    { icon: Shield, title: "Digital Security", desc: "Encrypted data" },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-navy via-primary to-primary-light opacity-95"></div>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjA1IiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-30"></div>
        
        <div className="container mx-auto container-padding relative z-10">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 animate-fade-in-up">
              Powering India's Supply Chain - One Smart Move at a Time
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-100 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              TranZfort Logistics blends three generations of trucking expertise with state-of-the-art technology, 
              delivering unmatched reliability, transparency, and control.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-white text-lg px-8">
                Get a Quote <ArrowRight className="ml-2" size={20} />
              </Button>
              <Button size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 text-white border-white text-lg px-8">
                Explore TSM
              </Button>
              <Link to="/client-login">
                <Button size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 text-white border-white text-lg px-8">
                  Client Login
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose TranZfort */}
      <section className="section-padding bg-background">
        <div className="container mx-auto container-padding">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-navy">
              Three Generations. One Smart Future.
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              For over six decades, TranZfort has been the driving force behind India's industrial supply chains,
              transporting everything from coal and steel to cement and FMCG goods.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-12">
            {[
              { stat: "60", suffix: "+", label: "Years in Trucking" },
              { stat: "15", suffix: "+", label: "Years in Technology" },
              { stat: "500", suffix: "+", label: "Active Clients" },
              { stat: "20", suffix: "+", label: "States Covered" },
              { stat: "98", suffix: "%", label: "On-Time Delivery" },
              { stat: "10", suffix: "M+", label: "Tons Moved Annually" },
            ].map((item, index) => (
              <Card key={index} className="hover-lift hover-glow border-primary/20 animate-scale-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <CardContent className="p-6 text-center">
                  <div className="text-4xl font-bold text-primary mb-2">
                    <StatCounter end={parseInt(item.stat)} suffix={item.suffix} />
                  </div>
                  <div className="text-sm text-muted-foreground">{item.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Link to="/about">
              <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">
                Discover Our Story <ArrowRight className="ml-2" size={18} />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Core Services */}
      <section className="section-padding bg-secondary/50">
        <div className="container mx-auto container-padding">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-navy">
              Comprehensive Logistics Solutions
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Tailored for every industry, powered by technology
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="hover-lift group cursor-pointer animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <CardContent className="p-6">
                  <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary transition-colors">
                    <service.icon className="text-primary group-hover:text-white transition-colors" size={28} />
                  </div>
                  <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/services">
              <Button size="lg" className="bg-primary hover:bg-primary-light">
                View All Services <ArrowRight className="ml-2" size={18} />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Technology Advantage */}
      <section className="section-padding bg-navy text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48Y2lyY2xlIGN4PSI1MCIgY3k9IjUwIiByPSI0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLXdpZHRoPSIyIi8+PC9zdmc+')]"></div>
        
        <div className="container mx-auto container-padding relative z-10">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              TranZfort TSM - The Future of Trucking is Digital
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Our proprietary Transport Management System puts control in your hands with live tracking,
              analytics, and seamless billing transparency.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {features.map((feature, index) => (
              <div key={index} className="text-center animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-4 animate-float" style={{ animationDelay: `${index * 0.3}s` }}>
                  <feature.icon className="text-accent" size={32} />
                </div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-400">{feature.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link to="/technology">
              <Button size="lg" className="bg-accent hover:bg-accent/90 mr-4">
                Explore the Portal <ArrowRight className="ml-2" size={18} />
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
              Book a Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Industries We Serve */}
      <section className="section-padding bg-background">
        <div className="container mx-auto container-padding">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-navy">
              Trusted Across India's Industrial Backbone
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Serving diverse sectors with specialized logistics solutions
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {industries.map((industry, index) => (
              <Card key={index} className="hover-lift hover:border-primary cursor-pointer animate-scale-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <CardContent className="p-6 text-center">
                  <p className="font-semibold text-navy">{industry}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/industries">
              <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">
                Explore Industries <ArrowRight className="ml-2" size={18} />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding bg-secondary/50">
        <div className="container mx-auto container-padding">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-navy">
              Trusted by India's Leading Industries
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                text: "TranZfort has revolutionized our operations by reducing downtime and providing crystal-clear dispatch visibility across multiple plants. The TSM platform truly makes logistics transparent and efficient.",
                author: "Operations Head",
                company: "Major Cement Manufacturer",
              },
              {
                text: "Finally, a logistics partner that delivers real-time tracking without the hassle. The client portal has been a game-changer for our supply chain management.",
                author: "Procurement Lead",
                company: "Leading Mining Company",
              },
            ].map((testimonial, index) => (
              <Card key={index} className="animate-fade-in-up" style={{ animationDelay: `${index * 0.2}s` }}>
                <CardContent className="p-8">
                  <div className="flex mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="text-accent fill-accent" size={20} />
                    ))}
                  </div>
                  <p className="text-lg mb-6 italic text-muted-foreground">"{testimonial.text}"</p>
                  <div>
                    <p className="font-semibold text-navy">{testimonial.author}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.company}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-br from-primary to-primary-light text-white">
        <div className="container mx-auto container-padding text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 animate-fade-in-up">
            Ready to Move Smarter?
          </h2>
          <p className="text-xl mb-8 text-gray-100 max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            Partner with TranZfort - a logistics leader that fuses decades of experience with integrity
            and cutting-edge innovation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
            <Link to="/contact">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-white">
                Request a Quote <ArrowRight className="ml-2" size={18} />
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 border-white text-white">
              Book a Demo
            </Button>
            <Link to="/client-login">
              <Button size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 border-white text-white">
                Login to Portal
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
