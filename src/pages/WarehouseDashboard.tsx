import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Package, 
  ArrowUp, 
  ArrowDown, 
  Eye, 
  FileText, 
  MapPin,
  User,
  Phone,
  Mail,
  Calendar,
  TrendingUp,
  TrendingDown,
  Clock
} from "lucide-react";
import { useParams } from "react-router-dom";

const WarehouseDashboard = () => {
  const { warehouseId } = useParams();

  // Mock warehouse data
  const warehouseData = {
    id: warehouseId || "GD-LHR-001",
    location: "Lahore Industrial Area, Block C",
    manager: {
      name: "Ahmad Hassan",
      phone: "+92 300 1234567",
      email: "ahmad@godams.com",
      image: "/placeholder.svg"
    },
    subscriptionPlan: "Storage + Dispatching",
    status: "Active",
    capacity: "Half Marla (125 sq ft)",
    occupancy: 85,
    monthlyRent: 7500,
    nextBilling: "2024-02-15"
  };

  const inventoryStats = {
    totalItems: 1247,
    lowStock: 23,
    outOfStock: 5,
    newArrivals: 47
  };

  const recentActivity = [
    {
      id: 1,
      type: "stock_in",
      description: "Electronics shipment received",
      quantity: 150,
      timestamp: "2 hours ago",
      status: "completed"
    },
    {
      id: 2,
      type: "stock_out",
      description: "Order #12345 dispatched",
      quantity: 25, 
      timestamp: "4 hours ago",
      status: "completed"
    },
    {
      id: 3,
      type: "visit_request",
      description: "Manager visit requested",
      timestamp: "1 day ago",
      status: "approved"
    },
    {
      id: 4,
      type: "dispatch",
      description: "Shopify order auto-forwarded",
      quantity: 12,
      timestamp: "1 day ago",
      status: "in_progress"
    }
  ];

  const quickActions = [
    {
      title: "Inventory Overview",
      description: "View all stored items",
      icon: Package,
      action: "/dashboard/warehouse/inventory",
      color: "primary"
    },
    {
      title: "Stock In",
      description: "Add new inventory",
      icon: ArrowUp,
      action: "/dashboard/warehouse/stock-in",
      color: "accent"
    },
    {
      title: "Stock Out",
      description: "Process outgoing items",
      icon: ArrowDown,
      action: "/dashboard/warehouse/stock-out",
      color: "secondary"
    },
    {
      title: "Request Visit",
      description: "Schedule manager visit",
      icon: Eye,
      action: "/dashboard/warehouse/visit",
      color: "muted"
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Warehouse Dashboard</h1>
          <p className="text-muted-foreground">
            Managing {warehouseData.id}
          </p>
        </div>
        <Badge className="bg-green-100 text-green-800 border-green-200">
          {warehouseData.status}
        </Badge>
      </div>

      {/* Warehouse Details Card */}
      <Card className="shadow-card border-border/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5 text-primary" />
            Warehouse Information
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Warehouse ID</p>
              <p className="font-semibold">{warehouseData.id}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Location</p>
              <p className="font-semibold">{warehouseData.location}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Plan</p>
              <p className="font-semibold">{warehouseData.subscriptionPlan}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Capacity</p>
              <p className="font-semibold">{warehouseData.capacity}</p>
            </div>
          </div>

          <div className="mt-6 p-4 bg-muted/50 rounded-lg">
            <div className="flex items-center gap-4 mb-3">
              <div className="bg-gradient-to-r from-primary to-primary-glow p-2 rounded-lg">
                <User className="h-5 w-5 text-primary-foreground" />
              </div>
              <div>
                <p className="font-semibold">Warehouse Manager</p>
                <p className="text-sm text-muted-foreground">Your dedicated point of contact</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div className="flex items-center gap-2">
                <User className="h-4 w-4 text-muted-foreground" />
                <span>{warehouseData.manager.name}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <span>{warehouseData.manager.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <span>{warehouseData.manager.email}</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="shadow-card border-border/50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Items</p>
                <p className="text-2xl font-bold">{inventoryStats.totalItems.toLocaleString()}</p>
              </div>
              <Package className="h-8 w-8 text-primary" />
            </div>
            <div className="flex items-center gap-1 mt-2 text-sm">
              <TrendingUp className="h-4 w-4 text-green-600" />
              <span className="text-green-600">+12% from last month</span>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-card border-border/50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Low Stock</p>
                <p className="text-2xl font-bold text-amber-600">{inventoryStats.lowStock}</p>
              </div>
              <TrendingDown className="h-8 w-8 text-amber-600" />
            </div>
            <div className="flex items-center gap-1 mt-2 text-sm">
              <Clock className="h-4 w-4 text-amber-600" />
              <span className="text-amber-600">Requires attention</span>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-card border-border/50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Out of Stock</p>
                <p className="text-2xl font-bold text-red-600">{inventoryStats.outOfStock}</p>
              </div>
              <Package className="h-8 w-8 text-red-600" />
            </div>
            <div className="flex items-center gap-1 mt-2 text-sm">
              <Clock className="h-4 w-4 text-red-600" />
              <span className="text-red-600">Urgent restock needed</span>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-card border-border/50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">New Arrivals</p>
                <p className="text-2xl font-bold text-green-600">{inventoryStats.newArrivals}</p>
              </div>
              <ArrowUp className="h-8 w-8 text-green-600" />
            </div>
            <div className="flex items-center gap-1 mt-2 text-sm">
              <Calendar className="h-4 w-4 text-green-600" />
              <span className="text-green-600">This week</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-2xl font-bold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action, index) => {
            const Icon = action.icon;
            return (
              <Card key={index} className="hover:shadow-elegant transition-all duration-300 cursor-pointer border-border/50 group">
                <CardContent className="p-6">
                  <div className="text-center">
                    <div className={`p-3 rounded-xl mx-auto mb-3 inline-flex ${
                      action.color === 'accent' ? 'bg-accent/20 text-accent' :
                      action.color === 'primary' ? 'bg-primary/20 text-primary' :
                      action.color === 'secondary' ? 'bg-secondary/20 text-secondary-foreground' :
                      'bg-muted text-muted-foreground'
                    }`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="font-semibold mb-2 group-hover:text-primary transition-colors">
                      {action.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {action.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Recent Activity */}
      <Card className="shadow-card border-border/50">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-primary" />
              Recent Activity
            </span>
            <Button variant="outline" size="sm">
              View All
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-center justify-between p-3 rounded-lg border border-border/50">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${
                    activity.type === 'stock_in' ? 'bg-green-100 text-green-700' :
                    activity.type === 'stock_out' ? 'bg-blue-100 text-blue-700' :
                    activity.type === 'visit_request' ? 'bg-purple-100 text-purple-700' :
                    'bg-orange-100 text-orange-700'
                  }`}>
                    {activity.type === 'stock_in' && <ArrowUp className="h-4 w-4" />}
                    {activity.type === 'stock_out' && <ArrowDown className="h-4 w-4" />}
                    {activity.type === 'visit_request' && <Eye className="h-4 w-4" />}
                    {activity.type === 'dispatch' && <Package className="h-4 w-4" />}
                  </div>
                  <div>
                    <p className="font-medium">{activity.description}</p>
                    <p className="text-sm text-muted-foreground">{activity.timestamp}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {activity.quantity && (
                    <span className="text-sm font-medium">
                      Qty: {activity.quantity}
                    </span>
                  )}
                  <Badge className={
                    activity.status === 'completed' ? 'bg-green-100 text-green-800 border-green-200' :
                    activity.status === 'approved' ? 'bg-blue-100 text-blue-800 border-blue-200' :
                    'bg-orange-100 text-orange-800 border-orange-200'
                  }>
                    {activity.status.replace('_', ' ')}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default WarehouseDashboard;