import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Lock, Mail } from "lucide-react";

const ClientLogin = () => {
  return (
    <div className="min-h-screen pt-20 bg-background">
      <section className="relative pt-20 pb-16 bg-gradient-to-br from-navy via-primary to-primary-light text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjA1IiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-30"></div>
        <div className="container mx-auto container-padding relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in-up">
              Client Login
            </h1>
            <p className="text-xl text-gray-100 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              Secure access to your TranZfort TSM dashboard, live tracking, and analytics.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container mx-auto container-padding">
          <div className="max-w-md mx-auto">
            <Card className="animate-scale-in">
              <CardContent className="p-8 space-y-6">
                <div className="text-center space-y-2">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 mb-2">
                    <Lock className="text-primary" size={28} />
                  </div>
                  <h2 className="text-2xl font-bold text-navy">Welcome back</h2>
                  <p className="text-sm text-muted-foreground">
                    Enter your registered credentials to access the client portal.
                  </p>
                </div>

                <form className="space-y-5">
                  <div className="space-y-2">
                    <Label htmlFor="email">Work Email</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                      <Input
                        id="email"
                        type="email"
                        placeholder="you@company.com"
                        className="pl-9"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <Input id="password" type="password" placeholder="Enter your password" />
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Forgot password? Contact your TranZfort SPOC.</span>
                  </div>

                  <Button type="submit" size="lg" className="w-full bg-primary hover:bg-primary-light">
                    Login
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

export default ClientLogin;
