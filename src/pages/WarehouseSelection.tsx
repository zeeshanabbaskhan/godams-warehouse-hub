import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Building2, CheckCircle } from "lucide-react";
import Header from "@/components/Header";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const WarehouseSelection = () => {
  const navigate = useNavigate();
  const [selectedWarehouse, setSelectedWarehouse] = useState<string | null>(null);

  const warehouses = [
    {
      id: "W-023",
      location: "DHA Phase 5, Lahore",
      address: "Plot 234, Main Boulevard, DHA Phase 5",
      manager: "Ahmed Khan",
      phone: "+92 300 1234567",
      availability: "Available",
      features: ["24/7 Security", "Climate Control", "CCTV Monitoring"]
    },
    {
      id: "W-045",
      location: "Gulberg III, Lahore",
      address: "Block M, Commercial Area, Gulberg III",
      manager: "Sara Ali",
      phone: "+92 321 9876543",
      availability: "Available",
      features: ["Fire Safety", "Loading Dock", "Parking Space"]
    },
    {
      id: "W-067",
      location: "Model Town, Lahore",
      address: "Link Road, Model Town Extension",
      manager: "Hassan Raza",
      phone: "+92 333 4567890",
      availability: "Available",
      features: ["Security Guards", "Easy Access", "Covered Area"]
    }
  ];

  const handleProceedToPayment = () => {
    if (selectedWarehouse) {
      navigate("/payment-history"); // Redirect to payment page in real implementation
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-primary/5">
      <Header />
      
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4">Select Your Warehouse</h1>
            <p className="text-xl text-muted-foreground">
              Choose an available warehouse slot for your storage plan
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {warehouses.map((warehouse) => (
              <Card
                key={warehouse.id}
                className={`cursor-pointer transition-all duration-300 hover:shadow-elegant ${
                  selectedWarehouse === warehouse.id
                    ? "ring-2 ring-accent shadow-glow"
                    : "border-border/50"
                }`}
                onClick={() => setSelectedWarehouse(warehouse.id)}
              >
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <div className="bg-gradient-to-r from-primary to-primary-glow p-3 rounded-xl">
                      <Building2 className="h-6 w-6 text-primary-foreground" />
                    </div>
                    {selectedWarehouse === warehouse.id && (
                      <CheckCircle className="h-6 w-6 text-accent" />
                    )}
                  </div>
                  <CardTitle className="text-xl">{warehouse.id}</CardTitle>
                  <CardDescription>
                    <div className="flex items-start gap-2 mt-2">
                      <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                      <span>{warehouse.location}</span>
                    </div>
                  </CardDescription>
                </CardHeader>

                <CardContent>
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm text-muted-foreground">Full Address</p>
                      <p className="text-sm">{warehouse.address}</p>
                    </div>

                    <div>
                      <p className="text-sm text-muted-foreground">Warehouse Manager</p>
                      <p className="text-sm font-medium">{warehouse.manager}</p>
                      <p className="text-xs text-muted-foreground">{warehouse.phone}</p>
                    </div>

                    <div>
                      <Badge variant="default" className="mb-2">
                        {warehouse.availability}
                      </Badge>
                      <div className="flex flex-wrap gap-1 mt-2">
                        {warehouse.features.map((feature, i) => (
                          <Badge key={i} variant="secondary" className="text-xs">
                            {feature}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {selectedWarehouse && (
            <div className="mt-8 flex justify-center">
              <Button
                size="lg"
                onClick={handleProceedToPayment}
                className="bg-gradient-to-r from-accent to-accent-light hover:from-accent-dark hover:to-accent shadow-elegant font-semibold"
              >
                Proceed to Payment
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default WarehouseSelection;