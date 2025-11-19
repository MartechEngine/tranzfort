import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Target, Eye, Heart, Leaf, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const About = () => {
  const values = [
    {
      icon: Heart,
      title: "Integrity in Every Mile",
      description: "Honest dealings and ethical practices at every step of our journey.",
    },
    {
      icon: Target,
      title: "Innovation with Purpose",
      description: "Adopting technology that solves real-world logistics challenges.",
    },
    {
      icon: Eye,
      title: "Client-First Approach",
      description: "Prioritizing your needs for tailored, responsive service.",
    },
    {
      icon: Leaf,
      title: "Sustainable Growth",
      description: "Committing to environmental responsibility and long-term partnerships.",
    },
  ];

  const milestones = [
    { year: "1960s", title: "The Foundation", desc: "Started as a modest trucking operation serving local mines and factories" },
    { year: "1990s", title: "National Expansion", desc: "Scaled operations nationwide through economic reforms and infrastructure growth" },
    { year: "2000s", title: "Fleet Modernization", desc: "Second generation invested heavily in modern vehicles and key industry partnerships" },
    { year: "2010s", title: "Digital Transformation", desc: "Third generation introduced AI-driven tools and client-centric platforms" },
    { year: "2020s", title: "Tech-Enabled Leader", desc: "Launched TranZfort TSM, becoming India's most transparent logistics network" },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative pt-20 pb-16 bg-gradient-to-br from-navy via-primary to-primary-light text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjA1IiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-30"></div>
        
        <div className="container mx-auto container-padding relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in-up">
              Legacy on Wheels. Innovation in Motion.
            </h1>
            <p className="text-xl text-gray-100 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              Three generations of family-owned excellence, now powered by cutting-edge technology
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="section-padding bg-background">
        <div className="container mx-auto container-padding">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in-up">
              <h2 className="text-4xl font-bold mb-6 text-navy">Our Story</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  TranZfort Logistics embodies the perfect blend of time-honored tradition and forward-thinking transformation. 
                  As a third-generation family-owned enterprise, our roots trace back over 60 years to the bustling 
                  industrial heartlands of India, where we began transporting essential goods with a small fleet and 
                  a big commitment to reliability.
                </p>
                <p>
                  Founded in the 1960s by our visionary patriarch, TranZfort started as a modest trucking operation serving 
                  local mines and factories. Through the economic reforms of the 1990s, we expanded nationwide, navigating 
                  challenges like infrastructure growth and regulatory changes while building a reputation for punctuality and trust.
                </p>
                <p>
                  The second generation scaled our operations, forging key partnerships in coal, steel, and cement sectors, 
                  and investing in fleet modernization. Today, the third generation - armed with over 15 years in technology 
                  and marketing - has digitized our ecosystem, introducing AI-driven tools and client-centric platforms that 
                  mirror India's rapid industrial evolution.
                </p>
                <p className="font-semibold text-foreground">
                  From manual logbooks to cloud-based analytics, our journey parallels the nation's progress, serving over 
                  500 clients and handling millions of tons annually.
                </p>
              </div>
            </div>

            <div className="animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              <Card className="bg-secondary/50">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold mb-6 text-navy">Our Journey</h3>
                  <div className="space-y-6">
                    {milestones.map((milestone, index) => (
                      <div key={index} className="flex gap-4">
                        <div className="flex-shrink-0">
                          <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center text-white font-bold">
                            {milestone.year}
                          </div>
                        </div>
                        <div>
                          <h4 className="text-lg font-semibold text-navy mb-1">{milestone.title}</h4>
                          <p className="text-sm text-muted-foreground">{milestone.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section-padding bg-secondary/50">
        <div className="container mx-auto container-padding">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="hover-lift animate-fade-in-up">
              <CardContent className="p-8">
                <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Target className="text-primary" size={28} />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-navy">Our Mission</h3>
                <p className="text-muted-foreground">
                  To empower clients with real-time visibility, data-informed decisions, and seamless logistics 
                  that drive business growth. We leverage technology to eliminate inefficiencies while maintaining 
                  the personal touch of family service.
                </p>
              </CardContent>
            </Card>

            <Card className="hover-lift animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              <CardContent className="p-8">
                <div className="w-14 h-14 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                  <Eye className="text-accent" size={28} />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-navy">Our Vision</h3>
                <p className="text-muted-foreground">
                  To emerge as India's premier tech-enabled logistics provider by 2030, setting new standards in 
                  transparency and efficiency. We envision a future where every shipment is traceable, predictable, 
                  and sustainable.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* The New Generation Vision */}
      <section className="section-padding bg-background">
        <div className="container mx-auto container-padding">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12 animate-fade-in-up">
              <h2 className="text-4xl font-bold mb-4 text-navy">The New Generation Vision</h2>
              <p className="text-lg text-muted-foreground">
                Led by tech-savvy innovators who blend tradition with transformation
              </p>
            </div>

            <div className="prose prose-lg max-w-none text-muted-foreground animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              <p>
                The third generation brings over 15 years of expertise in technology and marketing, fundamentally 
                reimagining how logistics operates in the digital age. We're not just moving goods - we're building 
                India's most transparent transport network.
              </p>
              <p>
                This vision includes sustainable practices like fuel-efficient routing powered by AI algorithms and 
                eco-friendly vehicle investments to reduce carbon footprints. We're pioneering green logistics while 
                enhancing operational speed through innovations like predictive maintenance, automated scheduling, 
                and blockchain-verified documentation.
              </p>
              <p className="font-semibold text-foreground">
                Our goal is simple: to make logistics so seamless and transparent that our clients focus on growing 
                their business, not managing transportation headaches.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section-padding bg-navy text-white">
        <div className="container mx-auto container-padding">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Core Values</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              The principles that guide every decision and every mile
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center animate-scale-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-4 animate-float" style={{ animationDelay: `${index * 0.3}s` }}>
                  <value.icon className="text-accent" size={32} />
                </div>
                <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                <p className="text-gray-400">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-gradient-to-br from-primary to-primary-light text-white">
        <div className="container mx-auto container-padding text-center">
          <h2 className="text-4xl font-bold mb-6 animate-fade-in-up">
            Join Us on This Journey
          </h2>
          <p className="text-xl mb-8 text-gray-100 max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            Experience the perfect blend of legacy expertise and modern innovation
          </p>
          <Link to="/contact">
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-white animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
              Contact Us Today <ArrowRight className="ml-2" size={18} />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default About;
