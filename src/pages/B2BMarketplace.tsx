import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  Search, 
  Building, 
  MapPin, 
  Package, 
  Star, 
  Filter,
  ArrowRight,
  Users,
  Handshake
} from "lucide-react";
import Header from "@/components/Header";
import { useState } from "react";

const B2BMarketplace = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const featuredListings = [
    {
      id: 1,
      companyName: "Lahore Logistics Hub",
      location: "Lahore Industrial Area",
      availableSpace: "3 marla",
      pricePerMarla: 4500,
      rating: 4.8,
      reviews: 24,
      description: "Prime location warehouse space perfect for cross-city expansion",
      features: ["24/7 Security", "Easy Access", "Loading Dock", "Climate Control"],
      verified: true,
      responseTime: "2 hours",
      image: "/placeholder.svg"
    },
    {
      id: 2,
      companyName: "Karachi Port Storage",
      location: "Karachi Port Area",
      availableSpace: "5 marla", 
      pricePerMarla: 5200,
      rating: 4.9,
      reviews: 31,
      description: "Strategic port location ideal for import/export businesses",
      features: ["Port Access", "Customs Support", "Cold Storage", "Container Handling"],
      verified: true,
      responseTime: "1 hour",
      image: "/placeholder.svg"
    },
    {
      id: 3,
      companyName: "Faisalabad Textile Co.",
      location: "Faisalabad Industrial Zone",
      availableSpace: "2 marla",
      pricePerMarla: 3800,
      rating: 4.6,
      reviews: 18,
      description: "Surplus space from established textile manufacturer",
      features: ["Manufacturing Zone", "Power Backup", "Wide Lanes", "Parking"],
      verified: true,
      responseTime: "4 hours",
      image: "/placeholder.svg"
    },
    {
      id: 4,
      companyName: "Rawalpindi Industrial Park",
      location: "Rawalpindi",
      availableSpace: "4 marla",
      pricePerMarla: 4200,
      rating: 4.7,
      reviews: 22,
      description: "Modern facility with excellent connectivity to major highways",
      features: ["Highway Access", "Modern Infrastructure", "Security", "Utilities"],
      verified: false,
      responseTime: "6 hours",
      image: "/placeholder.svg"
    }
  ];

  const categories = [
    { name: "All Locations", count: 156, active: true },
    { name: "Lahore", count: 43 },
    { name: "Karachi", count: 38 },
    { name: "Faisalabad", count: 27 },
    { name: "Rawalpindi", count: 22 },
    { name: "Other Cities", count: 26 }
  ];

  const useCases = [
    {
      title: "Cross-City Expansion",
      description: "Expand your business to new cities without heavy infrastructure investment",
      icon: Building,
      example: "Business A (Lahore) rents warehouse in Karachi from Business B for expansion"
    },
    {
      title: "E-commerce Partnerships", 
      description: "Partner with established businesses for fulfillment and storage",
      icon: Package,
      example: "Online store partners with manufacturer's surplus space for inventory"
    },
    {
      title: "Seasonal Collaboration",
      description: "Share warehouse space during peak and off-peak seasons",
      icon: Users,
      example: "Clothing brand shares space with sports equipment company"
    },
    {
      title: "Supply Chain Optimization",
      description: "Find strategic locations to optimize your logistics network",
      icon: Handshake,
      example: "Reduce shipping costs by renting space closer to customers"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-primary/5">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <div className="mb-4">
            <Badge className="bg-accent/20 text-accent-foreground border-accent/30">
              B2B Marketplace
            </Badge>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Business Warehouse
            <span className="block bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
              Marketplace
            </span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Connect with businesses to rent, share, or collaborate on warehouse space. 
            Expand your reach without the overhead.
          </p>
          
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-8">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="Search by location, company, or warehouse type..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-3 text-lg shadow-elegant"
              />
              <Button className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-primary to-primary-glow hover:from-primary-dark hover:to-primary">
                Search
              </Button>
            </div>
          </div>
        </div>

        {/* Use Cases Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6 text-center">How Businesses Use Our Marketplace</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {useCases.map((useCase, index) => {
              const Icon = useCase.icon;
              return (
                <Card key={index} className="shadow-card border-border/50 hover:shadow-elegant transition-all duration-300">
                  <CardContent className="p-6 text-center">
                    <div className="bg-gradient-to-r from-primary to-primary-glow p-3 rounded-xl inline-flex mb-4 shadow-elegant">
                      <Icon className="h-6 w-6 text-primary-foreground" />
                    </div>
                    <h3 className="font-semibold mb-2">{useCase.title}</h3>
                    <p className="text-sm text-muted-foreground mb-3">{useCase.description}</p>
                    <p className="text-xs text-primary font-medium italic">{useCase.example}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Categories Filter */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category, index) => (
              <Button
                key={index}
                variant={category.active ? "default" : "outline"}
                className={category.active ? "bg-gradient-to-r from-primary to-primary-glow shadow-elegant" : ""}
              >
                {category.name} ({category.count})
              </Button>
            ))}
          </div>
        </div>

        {/* Featured Listings */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">Featured Warehouse Spaces</h2>
            <Button variant="outline" className="gap-2">
              <Filter className="h-4 w-4" />
              More Filters
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {featuredListings.map((listing) => (
              <Card key={listing.id} className="shadow-card border-border/50 hover:shadow-elegant transition-all duration-300 overflow-hidden">
                <div className="relative">
                  <div className="h-48 bg-gradient-to-br from-muted to-muted/50 flex items-center justify-center">
                    <Building className="h-16 w-16 text-muted-foreground" />
                  </div>
                  {listing.verified && (
                    <Badge className="absolute top-2 right-2 bg-green-100 text-green-800 border-green-200">
                      Verified
                    </Badge>
                  )}
                </div>
                
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-lg">{listing.companyName}</h3>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium">{listing.rating}</span>
                      <span className="text-sm text-muted-foreground">({listing.reviews})</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-1 text-sm text-muted-foreground mb-2">
                    <MapPin className="h-4 w-4" />
                    {listing.location}
                  </div>
                  
                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                    {listing.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-1 mb-3">
                    {listing.features.slice(0, 2).map((feature, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {feature}
                      </Badge>
                    ))}
                    {listing.features.length > 2 && (
                      <Badge variant="secondary" className="text-xs">
                        +{listing.features.length - 2} more
                      </Badge>
                    )}
                  </div>
                  
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <p className="text-lg font-bold text-primary">
                        Rs. {listing.pricePerMarla.toLocaleString()}
                      </p>
                      <p className="text-xs text-muted-foreground">per marla/month</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">{listing.availableSpace}</p>
                      <p className="text-xs text-muted-foreground">available</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-muted-foreground">
                      Responds in {listing.responseTime}
                    </p>
                    <Button size="sm" className="bg-gradient-to-r from-primary to-primary-glow hover:from-primary-dark hover:to-primary">
                      Contact
                      <ArrowRight className="h-3 w-3 ml-1" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-gradient-to-r from-primary/10 to-primary-glow/10 rounded-2xl p-8 border border-primary/20">
          <h2 className="text-2xl font-bold mb-4">Have Surplus Warehouse Space?</h2>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            List your unused warehouse space and connect with businesses looking for storage solutions. 
            Turn your surplus into revenue.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-gradient-to-r from-accent to-accent-light hover:from-accent-dark hover:to-accent shadow-elegant">
              List Your Space
            </Button>
            <Button variant="outline">
              Learn More
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default B2BMarketplace;