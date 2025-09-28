import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, Star, Package, Truck, MessageSquare, Building2 } from "lucide-react";
import Header from "@/components/Header";
import { Link } from "react-router-dom";

const Plans = () => {
  const plans = [
    {
      id: 1,
      name: "Basic Storage",
      price: 6000,
      period: "month",
      description: "Perfect for small businesses starting out",
      details: "Half marla, no dispatching",
      icon: Package,
      features: [
        "Half marla storage space",
        "24/7 security monitoring",
        "Basic inventory tracking",
        "Monthly reports",
        "Email support"
      ],
      popular: false,
      color: "primary"
    },
    {
      id: 2,
      name: "Storage + Dispatching",
      price: 7500,
      period: "month",
      description: "Complete solution with dispatching services",
      details: "Half marla with dispatching",
      icon: Truck,
      features: [
        "Half marla storage space",
        "Dispatching services included",
        "Order management system",
        "Real-time tracking",
        "Priority support",
        "Shopify/Daraz integration"
      ],
      popular: true,
      color: "accent"
    },
    {
      id: 3,
      name: "Custom Dispatching",
      price: null,
      period: "quote",
      description: "Tailored dispatching for complex requirements",
      details: "User submits complexity details for custom quote",
      icon: MessageSquare,
      features: [
        "Custom dispatching solution",
        "Dedicated account manager",
        "Advanced integrations",
        "Custom workflows",
        "Premium support",
        "SLA guarantees"
      ],
      popular: false,
      color: "secondary"
    },
    {
      id: 4,
      name: "Large Storage",
      price: null,
      period: "quote",
      description: "Enterprise-level storage solutions",
      details: "Custom quotation for larger areas",
      icon: Building2,
      features: [
        "Custom storage area",
        "Scalable infrastructure",
        "Dedicated warehouse section",
        "Advanced security",
        "Custom reporting",
        "Enterprise support"
      ],
      popular: false,
      color: "muted"
    },
    {
      id: 5,
      name: "Consultation + Dispatch",
      price: 10500,
      period: "month",
      description: "Complete solution with expert consultation",
      details: "Consultation Rs. 3000 + Plan 2 Rs. 7500",
      icon: Star,
      features: [
        "Everything in Storage + Dispatching",
        "Expert consultation sessions",
        "Business optimization advice",
        "Growth strategy planning",
        "Quarterly business reviews",
        "VIP support"
      ],
      popular: false,
      color: "accent"
    }
  ];

  const getButtonVariant = (plan: any) => {
    if (plan.popular) return "default";
    if (plan.price === null) return "outline";
    return "secondary";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-primary/5">
      <Header />
      
      <div className="container mx-auto px-4 py-12">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="mb-4">
            <Badge className="bg-accent/20 text-accent-foreground border-accent/30">
              Warehouse Plans
            </Badge>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Choose Your Perfect
            <span className="block bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
              Storage Solution
            </span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            From basic storage to complete logistics solutions, we have plans designed 
            to scale with your business needs.
          </p>
        </div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {plans.map((plan) => {
            const Icon = plan.icon;
            return (
              <Card
                key={plan.id}
                className={`relative shadow-card hover:shadow-elegant transition-all duration-300 border-border/50 ${
                  plan.popular ? "ring-2 ring-accent/50 shadow-glow" : ""
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-accent text-accent-foreground shadow-elegant">
                      Most Popular
                    </Badge>
                  </div>
                )}

                <CardHeader className="text-center pb-4">
                  <div className="flex justify-center mb-4">
                    <div className={`p-3 rounded-xl shadow-elegant ${
                      plan.popular 
                        ? "bg-gradient-to-r from-accent to-accent-light" 
                        : "bg-gradient-to-r from-primary to-primary-glow"
                    }`}>
                      <Icon className="h-8 w-8 text-primary-foreground" />
                    </div>
                  </div>
                  
                  <CardTitle className="text-2xl font-bold mb-2">
                    {plan.name}
                  </CardTitle>
                  
                  <CardDescription className="text-muted-foreground mb-4">
                    {plan.description}
                  </CardDescription>
                  
                  <div className="text-center">
                    {plan.price ? (
                      <div>
                        <span className="text-4xl font-bold">
                          Rs. {plan.price.toLocaleString()}
                        </span>
                        <span className="text-muted-foreground">/{plan.period}</span>
                      </div>
                    ) : (
                      <div>
                        <span className="text-4xl font-bold text-accent">
                          Get Quote
                        </span>
                      </div>
                    )}
                  </div>
                  
                  <p className="text-sm text-muted-foreground mt-2">
                    {plan.details}
                  </p>
                </CardHeader>

                <CardContent className="pt-0">
                  <ul className="space-y-3 mb-6">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <Check className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Link to="/signup" className="block">
                    <Button
                      className={`w-full font-semibold transition-all duration-300 ${
                        plan.popular
                          ? "bg-gradient-to-r from-accent to-accent-light hover:from-accent-dark hover:to-accent shadow-elegant hover:shadow-glow"
                          : plan.price === null
                          ? "border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                          : "bg-gradient-to-r from-primary to-primary-glow hover:from-primary-dark hover:to-primary shadow-elegant"
                      }`}
                      variant={getButtonVariant(plan)}
                    >
                      {plan.price ? "Get Started" : "Request Quote"}
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-6">
            Need help choosing the right plan? Our team is here to help.
          </p>
          <Link to="/contact">
            <Button variant="outline" size="lg" className="font-semibold">
              Contact Our Team
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Plans;