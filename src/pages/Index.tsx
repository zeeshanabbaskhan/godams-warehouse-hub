import Header from "@/components/Header";
import Hero from "@/components/Hero";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Package, 
  Shield, 
  Truck, 
  Users, 
  Star, 
  CheckCircle,
  ArrowRight,
  Building,
  Zap
} from "lucide-react";
import { Link } from "react-router-dom";

const Index = () => {
  const services = [
    {
      icon: Package,
      title: "Smart Storage Solutions",
      description: "Secure, monitored warehouse space with flexible plans starting from half marla",
      features: ["24/7 Security", "Climate Control", "Inventory Tracking", "Monthly Reports"]
    },
    {
      icon: Truck,
      title: "Dispatching & Logistics", 
      description: "Complete order fulfillment with Shopify/Daraz integration and expert dispatch teams",
      features: ["Order Management", "Real-time Tracking", "E-commerce Integration", "Fast Processing"]
    },
    {
      icon: Users,
      title: "B2B Marketplace",
      description: "Connect with businesses to share warehouse space and expand across cities",
      features: ["Cross-city Expansion", "Surplus Space Rental", "Business Partnerships", "Network Growth"]
    },
    {
      icon: Shield,
      title: "Expert Consultation",
      description: "Strategic guidance for warehouse optimization and business growth planning",
      features: ["Business Analysis", "Growth Strategy", "Cost Optimization", "Expert Support"]
    }
  ];

  const testimonials = [
    {
      name: "Ahmad Hassan",
      company: "TechCorp Solutions",
      rating: 5,
      text: "Godams transformed our logistics. We expanded to 3 cities without heavy infrastructure investment."
    },
    {
      name: "Fatima Khan",
      company: "Fashion Forward",
      rating: 5, 
      text: "The dispatching integration with our Shopify store saved us countless hours. Highly recommended!"
    },
    {
      name: "Usman Ali",
      company: "Electronics Hub",
      rating: 5,
      text: "Found perfect warehouse partners through their B2B marketplace. Excellent service and support."
    }
  ];

  const stats = [
    { number: "500+", label: "Active Warehouses" },
    { number: "1000+", label: "Happy Businesses" },
    { number: "50+", label: "Cities Covered" },
    { number: "99.9%", label: "Uptime Guarantee" }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero />
      
      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-r from-primary/5 to-primary-glow/5">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                  {stat.number}
                </div>
                <div className="text-muted-foreground font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */} 
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="bg-primary/20 text-primary border-primary/30 mb-4">
              Our Services
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Complete Warehouse Solutions
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              From storage to dispatch, consultation to marketplace - everything you need to scale your business operations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Card key={index} className="shadow-card border-border/50 hover:shadow-elegant transition-all duration-300">
                  <CardHeader>
                    <div className="flex items-center gap-4 mb-4">
                      <div className="bg-gradient-to-r from-primary to-primary-glow p-3 rounded-xl shadow-elegant">
                        <Icon className="h-6 w-6 text-primary-foreground" />
                      </div>
                      <div>
                        <CardTitle className="text-xl">{service.title}</CardTitle>
                      </div>
                    </div>
                    <CardDescription className="text-base leading-relaxed">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-2">
                      {service.features.map((feature, fIndex) => (
                        <div key={fIndex} className="flex items-center gap-2 text-sm">
                          <CheckCircle className="h-4 w-4 text-accent flex-shrink-0" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gradient-to-br from-muted/30 to-primary/5">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="bg-accent/20 text-accent-foreground border-accent/30 mb-4">
              Success Stories  
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Trusted by Growing Businesses
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="shadow-card border-border/50">
                <CardContent className="p-6">
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-4 italic">
                    "{testimonial.text}"
                  </p>
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.company}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <Card className="bg-gradient-to-r from-primary to-primary-glow text-primary-foreground shadow-glow border-0">
            <CardContent className="p-12 text-center">
              <div className="max-w-3xl mx-auto">
                <Zap className="h-12 w-12 mx-auto mb-6 text-accent" />
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                  Ready to Scale Your Business?
                </h2>
                <p className="text-xl mb-8 text-primary-foreground/90">
                  Join hundreds of businesses already using Godams to streamline their warehouse operations and expand their reach.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link to="/signup">
                    <Button 
                      size="lg" 
                      className="bg-accent hover:bg-accent-dark text-accent-foreground shadow-elegant font-semibold text-lg px-8 py-4 h-auto"
                    >
                      Get Started Today
                      <ArrowRight className="ml-2 h-5 w-5" />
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
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default Index;
