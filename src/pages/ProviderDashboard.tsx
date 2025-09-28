import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Building, 
  DollarSign, 
  TrendingUp, 
  Users, 
  MapPin,
  Calendar,
  Plus,
  Eye,
  BarChart3
} from "lucide-react";

const ProviderDashboard = () => {
  const stats = {
    totalWarehouses: 12,
    rentedOut: 8,
    available: 4,
    monthlyEarnings: 540000,
    occupancyRate: 67
  };

  const warehouses = [
    {
      id: "WH-P001",
      location: "Lahore Industrial Area - Block A",
      totalSpace: "10 marla",
      availableSpace: "3 marla",
      rentedSpace: "7 marla",
      monthlyRate: 4500,
      status: "partially_rented",
      tenants: [
        { name: "Tech Solutions Ltd", space: "4 marla", rate: 4500 },
        { name: "Fashion Forward", space: "3 marla", rate: 4500 }
      ]
    },
    {
      id: "WH-P002", 
      location: "Karachi Port Area - Zone C",
      totalSpace: "15 marla",
      availableSpace: "0 marla",
      rentedSpace: "15 marla", 
      monthlyRate: 5200,
      status: "fully_rented",
      tenants: [
        { name: "Electronics Hub", space: "8 marla", rate: 5200 },
        { name: "Logistics Pro", space: "7 marla", rate: 5200 }
      ]
    },
    {
      id: "WH-P003",
      location: "Faisalabad Textile Zone",
      totalSpace: "8 marla", 
      availableSpace: "8 marla",
      rentedSpace: "0 marla",
      monthlyRate: 3800,
      status: "available",
      tenants: []
    }
  ];

  const recentActivity = [
    {
      id: 1,
      type: "new_rental",
      description: "Fashion Forward rented 3 marla at WH-P001",
      amount: 13500,
      timestamp: "2 days ago"
    },
    {
      id: 2,
      type: "payment_received",
      description: "Monthly rent received from Tech Solutions Ltd",
      amount: 18000,
      timestamp: "5 days ago"
    },
    {
      id: 3,
      type: "inquiry",
      description: "New inquiry for WH-P003 from potential tenant",
      timestamp: "1 week ago"
    }
  ];

  const salesRep = {
    name: "Ahmed Hassan",
    phone: "+92 301 2345678", 
    email: "ahmed.sales@godams.com",
    specialization: "Industrial Properties"
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'partially_rented':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'fully_rented':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'available':
        return 'Available';
      case 'partially_rented':
        return 'Partially Rented';
      case 'fully_rented':
        return 'Fully Rented';
      default:
        return status;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <Building className="h-8 w-8 text-primary" />
            Provider Dashboard
          </h1>
          <p className="text-muted-foreground">
            Manage your warehouse properties and track earnings
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Eye className="h-4 w-4 mr-2" />
            View Analytics
          </Button>
          <Button className="bg-gradient-to-r from-primary to-primary-glow hover:from-primary-dark hover:to-primary shadow-elegant">
            <Plus className="h-4 w-4 mr-2" />
            List Property
          </Button>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <Card className="shadow-card border-border/50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Properties</p>
                <p className="text-2xl font-bold">{stats.totalWarehouses}</p>
              </div>
              <Building className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-card border-border/50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Rented Out</p>
                <p className="text-2xl font-bold text-blue-600">{stats.rentedOut}</p>
              </div>
              <Users className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-card border-border/50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Available</p>
                <p className="text-2xl font-bold text-green-600">{stats.available}</p>
              </div>
              <Building className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-card border-border/50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Monthly Earnings</p>
                <p className="text-2xl font-bold text-green-600">
                  Rs. {(stats.monthlyEarnings / 1000).toLocaleString()}K
                </p>
              </div>
              <DollarSign className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-card border-border/50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Occupancy Rate</p>
                <p className="text-2xl font-bold text-accent">{stats.occupancyRate}%</p>
              </div>
              <BarChart3 className="h-8 w-8 text-accent" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Sales Representative */}
      <Card className="shadow-card border-border/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5 text-primary" />
            Your Assigned Sales Representative
          </CardTitle>
          <CardDescription>
            Your dedicated contact for property management and new opportunities
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="bg-gradient-to-r from-primary to-primary-glow p-3 rounded-xl shadow-elegant">
                <Users className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <p className="font-semibold text-lg">{salesRep.name}</p>
                <p className="text-sm text-muted-foreground">{salesRep.specialization}</p>
                <div className="flex items-center gap-4 mt-2 text-sm">
                  <span>📞 {salesRep.phone}</span>
                  <span>✉️ {salesRep.email}</span>
                </div>
              </div>
            </div>
            <Button variant="outline">
              Contact Sales Rep
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Warehouse Properties */}
      <div>
        <h2 className="text-2xl font-bold mb-4">Your Warehouse Properties</h2>
        <div className="grid gap-6">
          {warehouses.map((warehouse) => (
            <Card key={warehouse.id} className="shadow-card border-border/50 hover:shadow-elegant transition-all duration-300">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Building className="h-5 w-5 text-primary" />
                      {warehouse.id}
                    </CardTitle>
                    <CardDescription className="flex items-center gap-2 mt-1">
                      <MapPin className="h-4 w-4" />
                      {warehouse.location}
                    </CardDescription>
                  </div>
                  <Badge className={getStatusColor(warehouse.status)}>
                    {getStatusText(warehouse.status)}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Space</p>
                    <p className="font-semibold text-lg">{warehouse.totalSpace}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Available</p>
                    <p className="font-semibold text-lg text-green-600">{warehouse.availableSpace}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Rate per Marla</p>
                    <p className="font-semibold text-lg">Rs. {warehouse.monthlyRate.toLocaleString()}</p>
                  </div>
                </div>

                {warehouse.tenants.length > 0 && (
                  <div className="mb-4">
                    <p className="text-sm font-medium text-muted-foreground mb-2">Current Tenants:</p>
                    <div className="space-y-2">
                      {warehouse.tenants.map((tenant, index) => (
                        <div key={index} className="flex items-center justify-between p-2 rounded-lg bg-muted/50">
                          <div>
                            <p className="font-medium">{tenant.name}</p>
                            <p className="text-sm text-muted-foreground">{tenant.space} space</p>
                          </div>
                          <p className="font-semibold">
                            Rs. {(tenant.rate * parseInt(tenant.space)).toLocaleString()}/month
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex gap-2">
                  <Button variant="outline" className="flex-1">
                    <Eye className="h-4 w-4 mr-2" />
                    View Details
                  </Button>
                  {warehouse.status === 'available' && (
                    <Button className="flex-1 bg-gradient-to-r from-accent to-accent-light hover:from-accent-dark hover:to-accent">
                      Promote Listing
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <Card className="shadow-card border-border/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-primary" />
            Recent Activity
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-center justify-between p-3 rounded-lg border border-border/50">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${
                    activity.type === 'new_rental' ? 'bg-green-100 text-green-700' :
                    activity.type === 'payment_received' ? 'bg-blue-100 text-blue-700' :
                    'bg-orange-100 text-orange-700'
                  }`}>
                    {activity.type === 'new_rental' && <Plus className="h-4 w-4" />}
                    {activity.type === 'payment_received' && <DollarSign className="h-4 w-4" />}
                    {activity.type === 'inquiry' && <Eye className="h-4 w-4" />}
                  </div>
                  <div>
                    <p className="font-medium">{activity.description}</p>
                    <p className="text-sm text-muted-foreground">{activity.timestamp}</p>
                  </div>
                </div>
                {activity.amount && (
                  <p className="font-semibold text-green-600">
                    +Rs. {activity.amount.toLocaleString()}
                  </p>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ProviderDashboard;