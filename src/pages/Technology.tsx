import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  MapPin, BarChart3, Clock, Shield, FileText, Bell, 
  Smartphone, Lock, Zap, TrendingUp, ArrowRight 
} from "lucide-react";
import { Link } from "react-router-dom";

const Technology = () => {
  const features = [
    {
      icon: MapPin,
      title: "Real-Time GPS Tracking",
      description: "Powered by IoT devices and mobile apps, view live locations, ETAs, and route deviations on interactive maps. Reduces uncertainty and enables proactive issue resolution.",
    },
    {
      icon: Clock,
      title: "Automated Trip Management",
      description: "One-click trip creation, assignment, and monitoring. Receive live status updates, automated notifications, and digital proof of delivery (ePOD) via photo uploads.",
    },
    {
      icon: Smartphone,
      title: "Client Portal Access",
      description: "User-friendly, mobile-responsive dashboard for 24/7 access to trip histories, invoices, payment statuses, and custom reports - all consolidated in one place.",
    },
    {
      icon: BarChart3,
      title: "Performance Analytics",
      description: "Advanced data engines analyze delays, fuel consumption, and route efficiency. Generate heat maps and trend charts to achieve up to 20% cost savings.",
    },
    {
      icon: Zap,
      title: "Smart Scheduling & Route Optimization",
      description: "AI algorithms analyze real-time traffic, weather, and load weights to recommend optimal routes, minimizing empty miles and enhancing sustainability.",
    },
    {
      icon: FileText,
      title: "Digital Documentation & ePODs",
      description: "Eliminate paperwork with automated, time-stamped uploads of bills and compliance docs. Secure cloud storage ensures audit-ready records.",
    },
    {
      icon: Bell,
      title: "Alerts & Notifications",
      description: "Customizable SMS, email, or in-app alerts for milestones like loading completion, delays, breakdowns, or successful deliveries.",
    },
    {
      icon: Lock,
      title: "Security & Compliance",
      description: "End-to-end encryption, role-based access controls, and regular audits. Adheres to GDPR-inspired data protection standards.",
    },
  ];

  const benefits = [
    { stat: "15-25%", label: "Cost Reduction", icon: TrendingUp },
    { stat: "30%", label: "Faster Response Times", icon: Zap },
    { stat: "98%", label: "Client Satisfaction", icon: Shield },
    { stat: "100%", label: "Transparency", icon: Lock },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative pt-20 pb-16 bg-gradient-to-br from-navy via-primary to-primary-light text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48Y2lyY2xlIGN4PSI1MCIgY3k9IjUwIiByPSI0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLXdpZHRoPSIyIi8+PC9zdmc+')]opacity-20"></div>
        
        <div className="container mx-auto container-padding relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in-up">
              TranZfort TSM
            </h1>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
              Transparency, Control, and Intelligence in Every Shipment
            </h2>
            <p className="text-xl text-gray-100 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              Our proprietary Transport Management System redefines logistics management with seamless digital empowerment
            </p>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="section-padding bg-background">
        <div className="container mx-auto container-padding">
          <div className="max-w-4xl mx-auto text-center mb-16 animate-fade-in-up">
            <p className="text-lg text-muted-foreground mb-6">
              TranZfort TSM isn't merely a tool - it's the core engine powering our intelligent logistics ecosystem. 
              Developed in-house by blending decades of domain expertise with robust software engineering, it 
              automates processes, enhances visibility, and delivers actionable insights.
            </p>
            <p className="text-lg text-muted-foreground">
              Built on a secure cloud architecture with API integrations for ERP systems like SAP or Oracle, 
              TSM ensures scalability for businesses of all sizes, from SMEs to large enterprises.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            {benefits.map((benefit, index) => (
              <Card key={index} className="hover-lift animate-scale-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <CardContent className="p-6 text-center">
                  <benefit.icon className="mx-auto mb-3 text-accent" size={32} />
                  <div className="text-3xl font-bold text-primary mb-2">{benefit.stat}</div>
                  <div className="text-sm text-muted-foreground">{benefit.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Key Capabilities */}
      <section className="section-padding bg-secondary/50">
        <div className="container mx-auto container-padding">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-navy">Key Capabilities</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Comprehensive features designed to transform your logistics operations
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="hover-lift hover-glow group animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <CardContent className="p-6">
                  <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary transition-colors">
                    <feature.icon className="text-primary group-hover:text-white transition-colors" size={28} />
                  </div>
                  <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Integration & Customization */}
      <section className="section-padding bg-background">
        <div className="container mx-auto container-padding">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in-up">
              <h2 className="text-4xl font-bold mb-6 text-navy">Integration & Customization</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  TranZfort TSM seamlessly integrates with your existing business infrastructure. Connect with 
                  third-party tools for inventory management, accounting systems like Tally or QuickBooks, 
                  and enterprise resource planning (ERP) platforms such as SAP, Oracle, or Microsoft Dynamics.
                </p>
                <p>
                  Our flexible API architecture allows for custom integrations tailored to your specific workflows. 
                  Need predictive maintenance alerts? Want to integrate with your warehouse management system? 
                  We can build bespoke features that align perfectly with your operational requirements.
                </p>
                <p className="font-semibold text-foreground">
                  Every business is unique, and TSM adapts to your processes - not the other way around.
                </p>
              </div>

              <div className="mt-8 space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Zap className="text-primary" size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-navy mb-1">Quick Integration</h4>
                    <p className="text-sm text-muted-foreground">Connect with existing systems in days, not months</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <Shield className="text-accent" size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-navy mb-1">Secure APIs</h4>
                    <p className="text-sm text-muted-foreground">Enterprise-grade security with encrypted data transfer</p>
                  </div>
                </div>
              </div>
            </div>

            <Card className="animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-6 text-navy">ROI Benefits</h3>
                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="font-semibold text-navy">Operational Cost Reduction</span>
                      <span className="text-primary font-bold">15-25%</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-primary rounded-full" style={{ width: "75%" }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="font-semibold text-navy">Response Time Improvement</span>
                      <span className="text-accent font-bold">30%</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-accent rounded-full" style={{ width: "85%" }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="font-semibold text-navy">Client Satisfaction</span>
                      <span className="text-primary font-bold">98%</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-primary rounded-full" style={{ width: "98%" }}></div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Closing Statement */}
      <section className="section-padding bg-navy text-white">
        <div className="container mx-auto container-padding">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6 animate-fade-in-up">
              More Than Technology - It's Trust
            </h2>
            <p className="text-xl text-gray-300 mb-8 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              TranZfort TSM bridges the gap between clients and their supply chains, making every shipment measurable, 
              predictable, and fully transparent. It's our commitment to building scalable trust and efficiency.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
              <Button size="lg" className="bg-accent hover:bg-accent/90">
                Login to TSM <ArrowRight className="ml-2" size={18} />
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                Request a Demo
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Technology;
