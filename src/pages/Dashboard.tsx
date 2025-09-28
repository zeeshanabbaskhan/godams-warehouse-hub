import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Package, 
  Plus, 
  Settings, 
  Eye, 
  CreditCard, 
  Building, 
  User, 
  MapPin,
  Calendar
} from "lucide-react";
import Header from "@/components/Header";
import { Link } from "react-router-dom";

const Dashboard = () => {
  // Mock user data - will be replaced with real data from Supabase
  const userData = {
    name: "John Doe",
    companyName: "Acme Corporation",
    ownerName: "Jane Smith",
    email: "john@acme.com"
  };

  const subscriptions = [
    {
      id: "WH001",
      planName: "Storage + Dispatching",
      warehouseId: "GD-LHR-001",
      location: "Lahore Industrial Area",
      manager: {
        name: "Ahmad Hassan",
        phone: "+92 300 1234567",
        email: "ahmad@godams.com"
      },
      status: "Active",
      nextBilling: "2024-02-15",
      monthlyPrice: 7500
    },
    {
      id: "WH002", 
      planName: "Basic Storage",
      warehouseId: "GD-KHI-003",
      location: "Karachi Port Area",
      manager: {
        name: "Fatima Ali",
        phone: "+92 321 9876543",
        email: "fatima@godams.com"
      },
      status: "Active",
      nextBilling: "2024-02-20",
      monthlyPrice: 6000
    }
  ];

  const quickActions = [
    {
      title: "Add Warehouse Subscription",
      description: "Subscribe to a new warehouse plan",
      icon: Plus,
      href: "/plans",
      color: "accent"
    },
    {
      title: "Manage Existing Warehouses",
      description: "View and manage your warehouse subscriptions",
      icon: Settings,
      href: "/manage-warehouses",
      color: "primary"
    },
    {
      title: "View Requests", 
      description: "Check status of your pending requests",
      icon: Eye,
      href: "/requests",
      color: "secondary"
    },
    {
      title: "Payment History",
      description: "View your billing and payment history",
      icon: CreditCard,
      href: "/payments",
      color: "muted"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-primary/5">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            Welcome back, {userData.name}!
          </h1>
          <p className="text-muted-foreground text-lg">
            Manage your warehouse subscriptions and track your business operations.
          </p>
        </div>

        {/* User Info Card */}
        <Card className="mb-8 shadow-card border-border/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5 text-primary" />
              Account Information
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Full Name</p>
                <p className="font-semibold">{userData.name}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Company</p>
                <p className="font-semibold">{userData.companyName}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Owner</p>
                <p className="font-semibold">{userData.ownerName}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Email</p>
                <p className="font-semibold">{userData.email}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <Link key={index} to={action.href}>
                  <Card className="hover:shadow-elegant transition-all duration-300 cursor-pointer border-border/50 group">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-3">
                        <div className={`p-2 rounded-lg ${
                          action.color === 'accent' ? 'bg-accent/20 text-accent' :
                          action.color === 'primary' ? 'bg-primary/20 text-primary' :
                          action.color === 'secondary' ? 'bg-secondary/20 text-secondary-foreground' :
                          'bg-muted text-muted-foreground'
                        }`}>
                          <Icon className="h-5 w-5" />
                        </div>
                      </div>
                      <h3 className="font-semibold mb-2 group-hover:text-primary transition-colors">
                        {action.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {action.description}
                      </p>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Active Subscriptions */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold">Active Warehouse Subscriptions</h2>
            <Link to="/plans">
              <Button className="bg-gradient-to-r from-primary to-primary-glow hover:from-primary-dark hover:to-primary shadow-elegant">
                <Plus className="h-4 w-4 mr-2" />
                Add Subscription
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {subscriptions.map((subscription) => (
              <Card key={subscription.id} className="shadow-card border-border/50 hover:shadow-elegant transition-all duration-300">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <Building className="h-5 w-5 text-primary" />
                        {subscription.planName}
                      </CardTitle>
                      <CardDescription className="mt-1">
                        Warehouse ID: {subscription.warehouseId}
                      </CardDescription>
                    </div>
                    <Badge className="bg-green-100 text-green-800 border-green-200">
                      {subscription.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-sm">
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                      <span>{subscription.location}</span>
                    </div>

                    <div className="bg-muted/50 rounded-lg p-3">
                      <p className="text-sm font-medium mb-2">Warehouse Manager</p>
                      <div className="space-y-1 text-sm">
                        <p><strong>Name:</strong> {subscription.manager.name}</p>
                        <p><strong>Phone:</strong> {subscription.manager.phone}</p>
                        <p><strong>Email:</strong> {subscription.manager.email}</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="h-4 w-4" />
                        Next billing: {subscription.nextBilling}
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-primary">
                          Rs. {subscription.monthlyPrice.toLocaleString()}
                        </p>
                        <p className="text-sm text-muted-foreground">per month</p>
                      </div>
                    </div>

                    <div className="flex gap-2 pt-2">
                      <Link to={`/warehouse/${subscription.warehouseId}`} className="flex-1">
                        <Button variant="outline" className="w-full">
                          <Package className="h-4 w-4 mr-2" />
                          Manage
                        </Button>
                      </Link>
                      <Link to={`/warehouse/${subscription.warehouseId}/requests`} className="flex-1">
                        <Button variant="secondary" className="w-full">
                          <Eye className="h-4 w-4 mr-2" />
                          Requests
                        </Button>
                      </Link>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;