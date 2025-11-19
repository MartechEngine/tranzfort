import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Truck, Users, Code, TrendingUp, Heart, Trophy } from "lucide-react";

const Careers = () => {
  const positions = [
    {
      title: "Experienced Drivers",
      type: "Full-time",
      requirements: "CDL holders with GPS training",
      perks: ["Performance bonuses", "Safe-driving incentives", "Health insurance", "Paid training"],
    },
    {
      title: "Logistics Coordinators",
      type: "Full-time",
      requirements: "Manage dispatches via TSM platform",
      perks: ["Career advancement", "Technology training", "Competitive salary", "Remote options"],
    },
    {
      title: "Tech Specialists",
      type: "Full-time / Remote",
      requirements: "Developers for AI enhancements and TSM features",
      perks: ["Remote work", "Skill-building workshops", "Innovation bonus", "Latest tech stack"],
    },
  ];

  const benefits = [
    {
      icon: Heart,
      title: "Health & Wellness",
      description: "Comprehensive health insurance, regular check-ups, and wellness programs",
    },
    {
      icon: TrendingUp,
      title: "Career Growth",
      description: "Training programs, skill development, and clear advancement paths",
    },
    {
      icon: Trophy,
      title: "Performance Rewards",
      description: "Bonuses for exceptional performance, safety records, and innovation",
    },
    {
      icon: Users,
      title: "Family Environment",
      description: "Three generations of family values with a supportive team culture",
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
              Drive with Purpose. Grow with Technology.
            </h1>
            <p className="text-xl text-gray-100 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              Join TranZfort and be part of a dynamic team revolutionizing India's logistics industry
            </p>
          </div>
        </div>
      </section>

      {/* Why Join Us */}
      <section className="section-padding bg-background">
        <div className="container mx-auto container-padding">
          <div className="max-w-4xl mx-auto text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl font-bold mb-4 text-navy">Why Join TranZfort?</h2>
            <p className="text-lg text-muted-foreground">
              We seek passionate individuals - from drivers to tech specialists - who value innovation, safety, 
              and growth. Enjoy competitive salaries, training programs, health benefits, and opportunities 
              in a family-like environment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <Card key={index} className="hover-lift animate-scale-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <CardContent className="p-6 text-center">
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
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

      {/* Open Positions */}
      <section className="section-padding bg-secondary/50">
        <div className="container mx-auto container-padding">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-navy">Open Positions</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Explore exciting opportunities across various departments
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {positions.map((position, index) => (
              <Card key={index} className="hover-lift animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <CardContent className="p-8">
                  <div className="inline-block px-3 py-1 bg-accent/10 rounded-full text-sm font-medium text-accent mb-4">
                    {position.type}
                  </div>
                  <h3 className="text-2xl font-bold mb-3 text-navy">{position.title}</h3>
                  <p className="text-muted-foreground mb-6">{position.requirements}</p>
                  
                  <div className="space-y-2 mb-6">
                    <p className="font-semibold text-navy text-sm">Benefits & Perks:</p>
                    {position.perks.map((perk, pIndex) => (
                      <div key={pIndex} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0"></div>
                        <span className="text-sm text-muted-foreground">{perk}</span>
                      </div>
                    ))}
                  </div>

                  <Button className="w-full bg-primary hover:bg-primary-light">
                    Apply Now
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Employee Spotlight */}
      <section className="section-padding bg-background">
        <div className="container mx-auto container-padding">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl font-bold mb-4 text-navy">Employee Spotlights</h2>
            <p className="text-lg text-muted-foreground">Hear from our team members</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <Card className="animate-fade-in-up">
              <CardContent className="p-8">
                <div className="mb-4">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <Truck className="text-primary" size={28} />
                  </div>
                </div>
                <p className="text-lg italic text-muted-foreground mb-4">
                  "TranZfort invested in my GPS training and safe driving courses. Now I'm a senior driver 
                  with performance bonuses. It's like being part of a family."
                </p>
                <div>
                  <p className="font-semibold text-navy">Rajesh Kumar</p>
                  <p className="text-sm text-muted-foreground">Senior Driver, 8 years with TranZfort</p>
                </div>
              </CardContent>
            </Card>

            <Card className="animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              <CardContent className="p-8">
                <div className="mb-4">
                  <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mb-4">
                    <Code className="text-accent" size={28} />
                  </div>
                </div>
                <p className="text-lg italic text-muted-foreground mb-4">
                  "TranZfort invested in my tech training - now I optimize routes that save thousands! 
                  The innovation culture here is incredible."
                </p>
                <div>
                  <p className="font-semibold text-navy">Priya Sharma</p>
                  <p className="text-sm text-muted-foreground">Senior Coordinator, 5 years with TranZfort</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="section-padding bg-navy text-white">
        <div className="container mx-auto container-padding">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12 animate-fade-in-up">
              <h2 className="text-4xl font-bold mb-4">Apply Now</h2>
              <p className="text-xl text-gray-300">
                Take the first step towards an exciting career with TranZfort
              </p>
            </div>

            <Card className="animate-scale-in">
              <CardContent className="p-8">
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">First Name</Label>
                      <Input id="firstName" placeholder="Enter your first name" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Last Name</Label>
                      <Input id="lastName" placeholder="Enter your last name" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="your.email@example.com" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" type="tel" placeholder="+91-XXXXX-XXXXX" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="position">Position Applying For</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a position" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="driver">Experienced Driver</SelectItem>
                        <SelectItem value="coordinator">Logistics Coordinator</SelectItem>
                        <SelectItem value="tech">Tech Specialist</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="experience">Years of Experience</Label>
                    <Input id="experience" type="number" placeholder="Enter years of experience" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Why do you want to join TranZfort?</Label>
                    
                    <Textarea 
                      id="message" 
                      placeholder="Tell us about yourself and why you'd be a great fit..." 
                      rows={5}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="resume">Upload Resume (Optional)</Label>
                    <Input id="resume" type="file" accept=".pdf,.doc,.docx" />
                  </div>

                  <Button type="submit" size="lg" className="w-full bg-accent hover:bg-accent/90">
                    Submit Application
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

export default Careers;
