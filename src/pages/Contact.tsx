import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

const Contact = () => {
  const contactInfo = [
    {
      icon: MapPin,
      title: "Address",
      details: ["Industrial Area, Hadapsar", "Pune, Maharashtra, India", "PIN: 412308"],
    },
    {
      icon: Phone,
      title: "Phone",
      details: ["+91 927-092-3581", "Primary Contact"],
    },
    {
      icon: Mail,
      title: "Email",
      details: ["contact@tranzfort.com"],
    },
    {
      icon: Clock,
      title: "Business Hours",
      details: ["Monday - Saturday", "9:00 AM - 6:00 PM IST"],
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
              Let's Move Forward Together
            </h1>
            <p className="text-xl text-gray-100 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              We're here to discuss how TranZfort can optimize your logistics. Reach out for quotes, demos, or queries
            </p>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="section-padding bg-background">
        <div className="container mx-auto container-padding">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {contactInfo.map((info, index) => (
              <Card key={index} className="hover-lift animate-scale-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <CardContent className="p-6 text-center">
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <info.icon className="text-primary" size={28} />
                  </div>
                  <h3 className="text-lg font-semibold mb-3 text-navy">{info.title}</h3>
                  {info.details.map((detail, dIndex) => (
                    <p key={dIndex} className="text-sm text-muted-foreground">
                      {detail}
                    </p>
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center text-muted-foreground animate-fade-in-up">
            <p className="text-lg">
              Our team responds within 24 hours. For urgent matters, please call our toll-free number.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="section-padding bg-secondary/50">
        <div className="container mx-auto container-padding">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              {/* Form */}
              <Card className="animate-fade-in-up">
                <CardContent className="p-8">
                  <h2 className="text-3xl font-bold mb-6 text-navy">Send Us a Message</h2>
                  <form className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="name">Name</Label>
                      <Input id="name" placeholder="Your full name" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" type="email" placeholder="your.email@example.com" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone</Label>
                        <Input id="phone" type="tel" placeholder="+91-XXXXX-XXXXX" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="serviceInterest">Service Interest</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select service type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="quote">Get a Quote</SelectItem>
                          <SelectItem value="demo">Book a Demo</SelectItem>
                          <SelectItem value="partnership">Partnership Inquiry</SelectItem>
                          <SelectItem value="support">Technical Support</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Message</Label>
                      <Textarea 
                        id="message" 
                        placeholder="Tell us about your logistics needs..." 
                        rows={6}
                      />
                    </div>

                    <Button type="submit" size="lg" className="w-full bg-primary hover:bg-primary-light">
                      Submit Inquiry
                    </Button>
                  </form>
                </CardContent>
              </Card>

              {/* Additional Info */}
              <div className="space-y-8 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
                <div>
                  <h3 className="text-2xl font-bold mb-4 text-navy">Quick Response Guarantee</h3>
                  <p className="text-muted-foreground mb-4">
                    We understand that logistics is time-sensitive. Our dedicated support team ensures 
                    all inquiries are addressed within 24 hours during business days.
                  </p>
                  <p className="text-muted-foreground">
                    For urgent matters or existing clients, please use our priority support channels 
                    or contact your dedicated account manager directly.
                  </p>
                </div>

                <Card className="bg-primary/5 border-primary/20">
                  <CardContent className="p-6">
                    <h4 className="text-lg font-semibold mb-3 text-navy">Need Immediate Assistance?</h4>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <Phone className="text-primary flex-shrink-0" size={20} />
                        <div>
                          <p className="font-medium text-navy">Emergency Hotline</p>
                          <p className="text-sm text-muted-foreground">+91 927-092-3581</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Mail className="text-primary flex-shrink-0" size={20} />
                        <div>
                          <p className="font-medium text-navy">Priority Support</p>
                          <p className="text-sm text-muted-foreground">contact@tranzfort.com</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <h4 className="text-lg font-semibold mb-3 text-navy">What Happens Next?</h4>
                    <div className="space-y-3">
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                          1
                        </div>
                        <p className="text-sm text-muted-foreground">We review your inquiry and requirements</p>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                          2
                        </div>
                        <p className="text-sm text-muted-foreground">Our team contacts you within 24 hours</p>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                          3
                        </div>
                        <p className="text-sm text-muted-foreground">We schedule a consultation or demo</p>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                          4
                        </div>
                        <p className="text-sm text-muted-foreground">We provide a customized solution proposal</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section (Placeholder) */}
      <section className="section-padding bg-background">
        <div className="container mx-auto container-padding">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold mb-8 text-center text-navy animate-fade-in-up">Find Us</h2>
            <Card className="overflow-hidden animate-scale-in">
              <div className="w-full h-96 bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="mx-auto mb-4 text-primary" size={48} />
                  <p className="text-lg font-semibold text-navy mb-2">Industrial Area, Transport Nagar</p>
                  <p className="text-muted-foreground">New Delhi, India</p>
                  <Button className="mt-4 bg-primary hover:bg-primary-light">
                    Get Directions
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
