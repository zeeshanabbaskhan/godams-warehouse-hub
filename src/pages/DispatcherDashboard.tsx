import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Package, MapPin, Clock, CheckCircle, XCircle, AlertTriangle } from "lucide-react";
import Header from "@/components/Header";

const DispatcherDashboard = () => {
  const stats = [
    { title: "Assigned Orders", value: "12", icon: Package },
    { title: "In Progress", value: "3", icon: Clock },
    { title: "Completed Today", value: "8", icon: CheckCircle },
    { title: "Success Rate", value: "92%", icon: CheckCircle },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-primary/5">
      <Header />
      <div className="container mx-auto px-4 py-8">
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Dispatcher Dashboard</h1>
          <p className="text-muted-foreground">Manage and update dispatch orders</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <Card key={stat.title}>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    {stat.title}
                  </CardTitle>
                  <Icon className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stat.value}</div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Main Content */}
        <Tabs defaultValue="assigned" className="space-y-4">
          <TabsList>
            <TabsTrigger value="assigned">Assigned Orders</TabsTrigger>
            <TabsTrigger value="inprogress">In Progress</TabsTrigger>
            <TabsTrigger value="completed">Completed</TabsTrigger>
            <TabsTrigger value="failed">Failed/Issues</TabsTrigger>
          </TabsList>

          <TabsContent value="assigned" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Your Assigned Orders</CardTitle>
                <CardDescription>Orders awaiting dispatch</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Order ID</TableHead>
                      <TableHead>Client</TableHead>
                      <TableHead>Destination</TableHead>
                      <TableHead>Items</TableHead>
                      <TableHead>Priority</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {[
                      { id: "ORD-5043", client: "ABC Store", destination: "DHA Phase 5, Lahore", items: "Electronics - 5 items", priority: "High" },
                      { id: "ORD-5044", client: "XYZ Shop", destination: "Gulberg III, Lahore", items: "Clothing - 12 items", priority: "Medium" },
                      { id: "ORD-5045", client: "Fashion Hub", destination: "Model Town, Lahore", items: "Accessories - 8 items", priority: "Low" },
                    ].map((order) => (
                      <TableRow key={order.id}>
                        <TableCell className="font-medium">{order.id}</TableCell>
                        <TableCell>{order.client}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <MapPin className="h-4 w-4 text-muted-foreground" />
                            <span className="text-sm">{order.destination}</span>
                          </div>
                        </TableCell>
                        <TableCell>{order.items}</TableCell>
                        <TableCell>
                          <Badge variant={order.priority === "High" ? "destructive" : "secondary"}>
                            {order.priority}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Button size="sm">Start Dispatch</Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="inprogress" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Orders In Progress</CardTitle>
                <CardDescription>Currently being delivered</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { id: "ORD-5040", client: "Tech Store", destination: "Johar Town, Lahore", items: "Gadgets - 3 items", startedAt: "30 mins ago" },
                    { id: "ORD-5041", client: "Home Goods", destination: "Cantt, Lahore", items: "Furniture parts - 2 items", startedAt: "1 hour ago" },
                  ].map((order) => (
                    <div key={order.id} className="p-4 bg-muted/50 rounded-lg">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <p className="font-medium">{order.id}</p>
                          <p className="text-sm">{order.client}</p>
                          <p className="text-sm text-muted-foreground flex items-center gap-2 mt-1">
                            <MapPin className="h-4 w-4" />
                            {order.destination}
                          </p>
                        </div>
                        <Badge variant="default">In Transit</Badge>
                      </div>
                      <p className="text-xs text-muted-foreground mb-3">{order.items}</p>
                      <p className="text-xs text-muted-foreground mb-3">Started {order.startedAt}</p>
                      <div className="flex gap-2">
                        <Button size="sm" variant="default">
                          <CheckCircle className="h-4 w-4 mr-2" />
                          Mark Dispatched
                        </Button>
                        <Button size="sm" variant="outline">
                          <XCircle className="h-4 w-4 mr-2" />
                          Mark Failed
                        </Button>
                        <Button size="sm" variant="outline">
                          <AlertTriangle className="h-4 w-4 mr-2" />
                          Not Found
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="completed" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Completed Deliveries</CardTitle>
                <CardDescription>Successfully dispatched orders</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Order ID</TableHead>
                      <TableHead>Client</TableHead>
                      <TableHead>Destination</TableHead>
                      <TableHead>Completed At</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {[
                      { id: "ORD-5038", client: "Retail Store", destination: "Faisal Town", time: "2 hours ago", status: "Delivered" },
                      { id: "ORD-5037", client: "Online Shop", destination: "Wapda Town", time: "3 hours ago", status: "Delivered" },
                      { id: "ORD-5036", client: "Market Place", destination: "Bahria Town", time: "4 hours ago", status: "Delivered" },
                      { id: "ORD-5035", client: "Super Store", destination: "Garden Town", time: "5 hours ago", status: "Delivered" },
                    ].map((order) => (
                      <TableRow key={order.id}>
                        <TableCell className="font-medium">{order.id}</TableCell>
                        <TableCell>{order.client}</TableCell>
                        <TableCell>{order.destination}</TableCell>
                        <TableCell className="text-muted-foreground">{order.time}</TableCell>
                        <TableCell>
                          <Badge variant="default">
                            <CheckCircle className="h-3 w-3 mr-1" />
                            {order.status}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="failed" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Failed Deliveries & Issues</CardTitle>
                <CardDescription>Orders that encountered problems</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Order ID</TableHead>
                      <TableHead>Client</TableHead>
                      <TableHead>Issue</TableHead>
                      <TableHead>Time</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {[
                      { id: "ORD-5030", client: "City Store", issue: "Address not found", time: "Yesterday", status: "Not Found" },
                      { id: "ORD-5028", client: "Quick Shop", issue: "Customer unavailable", time: "2 days ago", status: "Failed" },
                    ].map((order) => (
                      <TableRow key={order.id}>
                        <TableCell className="font-medium">{order.id}</TableCell>
                        <TableCell>{order.client}</TableCell>
                        <TableCell className="text-muted-foreground">{order.issue}</TableCell>
                        <TableCell className="text-muted-foreground">{order.time}</TableCell>
                        <TableCell>
                          <Badge variant="destructive">{order.status}</Badge>
                        </TableCell>
                        <TableCell>
                          <Button size="sm" variant="outline">Retry</Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
      </div>
    </div>
  );
};

export default DispatcherDashboard;