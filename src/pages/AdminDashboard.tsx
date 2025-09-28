import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Shield, 
  Users, 
  MessageSquare, 
  UserCheck, 
  Truck, 
  BarChart3,
  FileText,
  CheckCircle,
  Clock,
  AlertTriangle,
  TrendingUp,
  TrendingDown
} from "lucide-react";

const AdminDashboard = () => {
  const stats = {
    totalUsers: 1247,
    activeWarehouses: 89,
    pendingRequests: 23,
    monthlyRevenue: 2850000
  };

  const recentRequests = [
    {
      id: "REQ-089",
      type: "Quote Request",
      user: "Tech Solutions Ltd",
      description: "Large storage requirement - 10 marla",
      priority: "high",
      assignedTo: "Sarah Ahmed (Sales)",
      status: "pending",
      createdAt: "2024-01-19"
    },
    {
      id: "REQ-090",
      type: "Stock In Approval",
      user: "Fashion Forward",
      description: "Inventory addition - 2000 units",
      priority: "medium", 
      assignedTo: "Ali Raza (Manager)",
      status: "approved",
      createdAt: "2024-01-19"
    },
    {
      id: "REQ-091",
      type: "Dispatch Issue",
      user: "Electronics Hub",
      description: "Failed delivery - address issue",
      priority: "urgent",
      assignedTo: "Courier Team A",
      status: "in_progress",
      createdAt: "2024-01-18"
    }
  ];

  const roleOverview = {
    directors: {
      name: "Directors",
      description: "Full system control and oversight",
      count: 3,
      permissions: ["Full Access", "System Settings", "User Management", "Financial Reports"]
    },
    salesReps: {
      name: "Sales Representatives", 
      description: "Handle quote requests and client communication",
      count: 12,
      permissions: ["Quote Management", "Client Chat", "Lead Generation", "Customer Support"]
    },
    managers: {
      name: "Warehouse Managers",
      description: "Approve operations and supervise staff",
      count: 25,
      permissions: ["Stock Approval", "Visit Scheduling", "Staff Supervision", "Quality Control"]
    },
    dispatchers: {
      name: "Dispatchers",
      description: "Handle order fulfillment and delivery",
      count: 45,
      permissions: ["Order Processing", "Status Updates", "Route Planning", "Delivery Tracking"]
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'high':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'approved':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'in_progress':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <Shield className="h-8 w-8 text-primary" />
            Admin Dashboard
          </h1>
          <p className="text-muted-foreground">
            System overview and management controls
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <FileText className="h-4 w-4 mr-2" />
            Reports
          </Button>
          <Button className="bg-gradient-to-r from-primary to-primary-glow hover:from-primary-dark hover:to-primary shadow-elegant">
            <Users className="h-4 w-4 mr-2" />
            User Management
          </Button>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="shadow-card border-border/50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Users</p>
                <p className="text-2xl font-bold">{stats.totalUsers.toLocaleString()}</p>
              </div>
              <Users className="h-8 w-8 text-primary" />
            </div>
            <div className="flex items-center gap-1 mt-2 text-sm">
              <TrendingUp className="h-4 w-4 text-green-600" />
              <span className="text-green-600">+8% this month</span>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-card border-border/50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Warehouses</p>
                <p className="text-2xl font-bold">{stats.activeWarehouses}</p>
              </div>
              <BarChart3 className="h-8 w-8 text-accent" />
            </div>
            <div className="flex items-center gap-1 mt-2 text-sm">
              <TrendingUp className="h-4 w-4 text-green-600" />
              <span className="text-green-600">+3 new this week</span>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-card border-border/50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Pending Requests</p>
                <p className="text-2xl font-bold text-amber-600">{stats.pendingRequests}</p>
              </div>
              <Clock className="h-8 w-8 text-amber-600" />
            </div>
            <div className="flex items-center gap-1 mt-2 text-sm">
              <AlertTriangle className="h-4 w-4 text-amber-600" />
              <span className="text-amber-600">Requires attention</span>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-card border-border/50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Monthly Revenue</p>
                <p className="text-2xl font-bold text-green-600">
                  Rs. {(stats.monthlyRevenue / 1000000).toFixed(1)}M
                </p>
              </div>
              <TrendingUp className="h-8 w-8 text-green-600" />
            </div>
            <div className="flex items-center gap-1 mt-2 text-sm">
              <TrendingUp className="h-4 w-4 text-green-600" />
              <span className="text-green-600">+15% vs last month</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList>
          <TabsTrigger value="overview">System Overview</TabsTrigger>
          <TabsTrigger value="roles">Role Management</TabsTrigger>
          <TabsTrigger value="requests">Pending Requests</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Recent Requests */}
          <Card className="shadow-card border-border/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-primary" />
                Recent System Activity
              </CardTitle>
              <CardDescription>
                Latest requests and system updates requiring attention
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentRequests.map((request) => (
                  <div key={request.id} className="flex items-center justify-between p-4 rounded-lg border border-border/50">
                    <div className="flex items-center gap-4">
                      <div className="flex flex-col gap-1">
                        <span className="font-semibold">{request.id}</span>
                        <span className="text-sm text-muted-foreground">{request.type}</span>
                      </div>
                      <div className="flex flex-col gap-1">
                        <span className="text-sm font-medium">{request.user}</span>
                        <span className="text-sm text-muted-foreground">{request.description}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className={getPriorityColor(request.priority)}>
                        {request.priority}
                      </Badge>
                      <Badge className={getStatusColor(request.status)}>
                        {request.status}
                      </Badge>
                      <Button size="sm" variant="outline">
                        Review
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="roles" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {Object.entries(roleOverview).map(([key, role]) => (
              <Card key={key} className="shadow-card border-border/50">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      {key === 'directors' && <Shield className="h-5 w-5 text-primary" />}
                      {key === 'salesReps' && <MessageSquare className="h-5 w-5 text-accent" />}
                      {key === 'managers' && <UserCheck className="h-5 w-5 text-secondary-foreground" />}
                      {key === 'dispatchers' && <Truck className="h-5 w-5 text-muted-foreground" />}
                      {role.name}
                    </span>
                    <Badge variant="secondary">{role.count} users</Badge>
                  </CardTitle>
                  <CardDescription>{role.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-muted-foreground">Permissions:</p>
                    <div className="flex flex-wrap gap-1">
                      {role.permissions.map((permission, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {permission}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <Button className="w-full mt-4" variant="outline">
                    Manage {role.name}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="requests" className="space-y-6">
          <Card className="shadow-card border-border/50">
            <CardHeader>
              <CardTitle>All Pending Requests</CardTitle>
              <CardDescription>
                System-wide requests requiring admin attention
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentRequests.filter(req => req.status === 'pending').map((request) => (
                  <div key={request.id} className="flex items-center justify-between p-4 rounded-lg border border-border/50 bg-yellow-50">
                    <div className="flex items-center gap-4">
                      <Clock className="h-5 w-5 text-yellow-600" />
                      <div>
                        <p className="font-semibold">{request.id} - {request.type}</p>
                        <p className="text-sm text-muted-foreground">{request.user}</p>
                        <p className="text-sm">{request.description}</p>
                        <p className="text-xs text-muted-foreground">Assigned to: {request.assignedTo}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className={getPriorityColor(request.priority)}>
                        {request.priority}
                      </Badge>
                      <Button size="sm" className="bg-gradient-to-r from-primary to-primary-glow hover:from-primary-dark hover:to-primary">
                        Process
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AdminDashboard;