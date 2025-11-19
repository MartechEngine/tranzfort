import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import logoHeader from "@/assets/logo-header.png";

const Navigation = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Technology", path: "/technology" },
    { name: "Services", path: "/services" },
    { name: "Industries", path: "/industries" },
    { name: "Fleet", path: "/fleet" },
    { name: "Careers", path: "/careers" },
    { name: "Partner With Us", path: "/partner" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 bg-background backdrop-blur-md border-b border-border/80 shadow-sm transition-all duration-300"
    >
      <div className="container mx-auto container-padding">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center">
            <img src={logoHeader} alt="TranZfort Logistics" className="h-12 w-auto" />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-2 rounded-full text-xs md:text-sm font-medium tracking-wide transition-colors ${
                  location.pathname === link.path
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary/80"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="hidden lg:flex items-center space-x-3">
            <Link to="/client-login">
              <Button
                variant="outline"
                size="sm"
                className="border-border text-foreground hover:bg-secondary/80 hover:text-foreground"
              >
                Client Login
              </Button>
            </Link>
            <Button
              size="sm"
              className="bg-accent text-accent-foreground hover:bg-accent/90 shadow-md hover:shadow-lg"
            >
              Get a Quote
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden pt-2 pb-4 animate-fade-in">
            <div className="flex flex-col space-y-2 bg-background border border-border rounded-2xl p-4 shadow-lg">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-4 py-2 rounded-full text-sm font-medium tracking-wide transition-colors ${
                    location.pathname === link.path
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary/80"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-4 space-y-2">
                <Link to="/client-login">
                  <Button
                    variant="outline"
                    className="w-full border-border text-foreground hover:bg-secondary/80 hover:text-foreground"
                  >
                    Client Login
                  </Button>
                </Link>
                <Button
                  className="w-full bg-accent text-accent-foreground hover:bg-accent/90 shadow-md hover:shadow-lg"
                >
                  Get a Quote
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
