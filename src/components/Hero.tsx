import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Package, Shield, Zap, Users } from "lucide-react";
import heroImage from "@/assets/warehouse-hero.jpg";

const Hero = () => {
  const features = [
    {
      icon: Package,
      title: "Smart Storage",
      description: "Efficient warehouse management"
    },
    {
      icon: Shield,
      title: "Secure & Safe",
      description: "24/7 monitored facilities"
    },
    {
      icon: Zap,
      title: "Fast Dispatch",
      description: "Quick order processing"
    },
    {
      icon: Users,
      title: "B2B Network",
      description: "Connect with businesses"
    }
  ];

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Modern warehouse facility"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-primary/50" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl">
          <div className="mb-6">
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-accent/20 text-accent-foreground rounded-full text-sm font-medium backdrop-blur-sm border border-accent/30">
              <Zap className="h-4 w-4" />
              Pakistan's Leading Warehouse Platform
            </span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground mb-6 leading-tight">
            Smart Warehouse
            <span className="block bg-gradient-to-r from-accent to-accent-light bg-clip-text text-transparent">
              Solutions
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-primary-foreground/90 mb-8 max-w-2xl leading-relaxed">
            Scale your business with our comprehensive warehouse management and marketplace platform. 
            From storage to dispatching, we've got you covered.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <Link to="/signup">
              <Button 
                size="lg" 
                className="bg-accent hover:bg-accent-dark text-accent-foreground shadow-elegant font-semibold text-lg px-8 py-4 h-auto group"
              >
                Get Started Today
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
            <Link to="/plans">
              <Button 
                size="lg" 
                variant="outline"
                className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 backdrop-blur-sm font-semibold text-lg px-8 py-4 h-auto"
              >
                View Plans
              </Button>
            </Link>
          </div>

          {/* Feature Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="bg-primary-foreground/10 backdrop-blur-md rounded-lg p-4 border border-primary-foreground/20 hover:bg-primary-foreground/20 transition-all duration-300"
                >
                  <Icon className="h-8 w-8 text-accent mb-2" />
                  <h3 className="font-semibold text-primary-foreground mb-1">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-primary-foreground/80">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;