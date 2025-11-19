import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Home, ArrowLeft } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-navy via-primary to-primary-light">
      <div className="text-center text-white px-4 animate-fade-in-up">
        <h1 className="mb-4 text-9xl font-bold">404</h1>
        <h2 className="mb-4 text-4xl font-bold">Page Not Found</h2>
        <p className="mb-8 text-xl text-gray-200">
          Oops! The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="/">
            <Button size="lg" className="bg-accent hover:bg-accent/90">
              <Home className="mr-2" size={20} />
              Return to Home
            </Button>
          </a>
          <Button 
            size="lg" 
            variant="outline" 
            className="bg-white/10 hover:bg-white/20 border-white text-white"
            onClick={() => window.history.back()}
          >
            <ArrowLeft className="mr-2" size={20} />
            Go Back
          </Button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
