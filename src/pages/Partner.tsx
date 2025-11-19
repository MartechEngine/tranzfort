import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Network, TrendingUp, Shield, Zap, CheckCircle2 } from "lucide-react";

const Partner = () => {
  const benefits = [
    {
      icon: Network,
      title: "Nationwide Network",
      description: "Access our extensive client base across 20+ states and multiple industries",
    },
    {
      icon: TrendingUp,
      title: "Higher Utilization",
      description: "Maximize your fleet utilization with consistent load matching through TSM",
    },
    {
      icon: Shield,
      title: "Prompt Payments",
      description: "Reliable payment schedules with transparent billing and digital invoicing",
    },
    {
      icon: Zap,
      title: "Technology Support",
      description: "Free access to TSM platform for load matching, tracking, and analytics",
    },
  ];

  const steps = [
    {
      step: "1",
      title: "Register",
      description: "Submit your fleet details, certifications, and company information through our simple online form",
    },
    {
      step: "2",
      title: "Verification",
      description: "Quick compliance check to ensure all safety and regulatory requirements are met",
    },
    {
      step: "3",
      title: "Onboarding",
      description: "Access TSM platform training for load matching, tracking, and reporting capabilities",
    },
    {
      step: "4",
      title: "Start Earning",
      description: "Begin receiving exclusive contracts, shared loads, and analytics insights to grow your business",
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
              Join India's Most Transparent Transport Network
            </h1>
            <p className="text-xl text-gray-100 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              Expand your reach by partnering with TranZfort and accessing our TSM platform, shared loads, 
              and nationwide client base
            </p>
          </div>
        </div>
      </section>

      {/* Partnership Benefits */}
      <section className="section-padding bg-background">
        <div className="container mx-auto container-padding">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-navy">Partnership Benefits</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              As a verified operator in our ecosystem, fleet owners and logistics providers gain access 
              to higher utilization rates, prompt payments, and tech support
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <Card key={index} className="hover-lift animate-scale-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <CardContent className="p-6 text-center">
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 animate-float" style={{ animationDelay: `${index * 0.3}s` }}>
                    <benefit.icon className="text-primary" size={28} />
                  </div>
                  <h3 className="text-lg font-semibold mb-2 text-navy">{benefit.title}</h3>
                  <p className="text-sm text-muted-foreground">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How to Partner */}
      <section className="section-padding bg-secondary/50">
        <div className="container mx-auto container-padding">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-navy">How to Partner with Us</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Simple four-step process to join our network
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((item, index) => (
              <div key={index} className="relative animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <Card className="hover-lift h-full">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center text-white font-bold text-xl mb-4">
                      {item.step}
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-navy">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </CardContent>
                </Card>
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <div className="w-8 h-0.5 bg-primary/30"></div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Requirements */}
      <section className="section-padding bg-background">
        <div className="container mx-auto container-padding">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12 animate-fade-in-up">
              <h2 className="text-4xl font-bold mb-4 text-navy">Partner Requirements</h2>
              <p className="text-lg text-muted-foreground">
                Ensure your business meets these criteria to join our network
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                "Valid transport operator license",
                "Minimum 5 vehicles with GPS capability",
                "Comprehensive insurance coverage",
                "Safety certifications and compliance",
                "Professional drivers with valid licenses",
                "Willingness to adopt TSM platform",
              ].map((requirement, index) => (
                <div key={index} className="flex items-start gap-3 animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                  <CheckCircle2 className="text-accent flex-shrink-0 mt-1" size={20} />
                  <span className="text-muted-foreground">{requirement}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="section-padding bg-navy text-white">
        <div className="container mx-auto container-padding">
          <div className="max-w-4xl mx-auto text-center">
            <div className="mb-8 animate-fade-in-up">
              <p className="text-2xl italic mb-6">
                "Partnering with TranZfort doubled our trips - their system is seamless and payments are always on time!"
              </p>
              <div>
                <p className="font-semibold text-xl">Rakesh Mehta</p>
                <p className="text-gray-400">Independent Fleet Owner, 3 years with TranZfort</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Registration Form */}
      <section className="section-padding bg-secondary/50">
        <div className="container mx-auto container-padding">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12 animate-fade-in-up">
              <h2 className="text-4xl font-bold mb-4 text-navy">Register as Partner</h2>
              <p className="text-lg text-muted-foreground">
                Fill out this form and our team will contact you within 24 hours
              </p>
            </div>

            <Card className="animate-scale-in">
              <CardContent className="p-8">
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="companyName">Company Name</Label>
                      <Input id="companyName" placeholder="Your company name" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="contactPerson">Contact Person</Label>
                      <Input id="contactPerson" placeholder="Full name" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" type="email" placeholder="company@example.com" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input id="phone" type="tel" placeholder="+91-XXXXX-XXXXX" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="fleetSize">Fleet Size</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select your fleet size" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="5-10">5-10 vehicles</SelectItem>
                        <SelectItem value="11-25">11-25 vehicles</SelectItem>
                        <SelectItem value="26-50">26-50 vehicles</SelectItem>
                        <SelectItem value="50+">50+ vehicles</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="location">Primary Operating Location</Label>
                    <Input id="location" placeholder="City, State" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="vehicleTypes">Vehicle Types</Label>
                    <Input id="vehicleTypes" placeholder="e.g., Multi-axle, Tippers, Rigid trucks" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Additional Information</Label>
                    <Textarea 
                      id="message" 
                      placeholder="Tell us about your fleet, experience, and why you want to partner with TranZfort..." 
                      rows={5}
                    />
                  </div>

                  <Button type="submit" size="lg" className="w-full bg-primary hover:bg-primary-light">
                    Submit Partnership Request
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Partner;
