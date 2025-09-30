import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Package, TruckIcon, UserCheck, AlertCircle, CheckCircle2, XCircle } from "lucide-react";
import Header from "@/components/Header";

const ManagerDashboard = () => {
  const stats = [
    { title: "Pending Approvals", value: "8", icon: AlertCircle },
    { title: "Active Dispatchers", value: "3", icon: UserCheck },
    { title: "Today's Stock In/Out", value: "24", icon: Package },
    { title: "Scheduled Visits", value: "5", icon: TruckIcon },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-primary/5">
      <Header />
      <div className="container mx-auto px-4 py-8">
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Manager Dashboard</h1>
          <p className="text-muted-foreground">Approve requests and supervise operations</p>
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
        <Tabs defaultValue="approvals" className="space-y-4">
          <TabsList>
            <TabsTrigger value="approvals">Pending Approvals</TabsTrigger>
            <TabsTrigger value="stock">Stock Management</TabsTrigger>
            <TabsTrigger value="visits">Visit Requests</TabsTrigger>
            <TabsTrigger value="dispatchers">Dispatchers</TabsTrigger>
          </TabsList>

          <TabsContent value="approvals" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Requests Requiring Approval</CardTitle>
                <CardDescription>Review and approve pending requests</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Request ID</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Client</TableHead>
                      <TableHead>Warehouse</TableHead>
                      <TableHead>Details</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {[
                      { id: "SI-1045", type: "Stock In", client: "ABC Traders", warehouse: "W-023", details: "500 units electronics" },
                      { id: "SO-2033", type: "Stock Out", client: "XYZ Corp", warehouse: "W-045", details: "200 units textiles" },
                      { id: "VR-3021", type: "Visit", client: "PQR Ltd", warehouse: "W-012", details: "Inspection visit" },
                    ].map((request) => (
                      <TableRow key={request.id}>
                        <TableCell className="font-medium">{request.id}</TableCell>
                        <TableCell>
                          <Badge variant="secondary">{request.type}</Badge>
                        </TableCell>
                        <TableCell>{request.client}</TableCell>
                        <TableCell>{request.warehouse}</TableCell>
                        <TableCell className="text-muted-foreground">{request.details}</TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button size="sm" variant="default">
                              <CheckCircle2 className="h-4 w-4 mr-1" />
                              Approve
                            </Button>
                            <Button size="sm" variant="outline">
                              <XCircle className="h-4 w-4 mr-1" />
                              Reject
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="stock" className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Recent Stock In</CardTitle>
                  <CardDescription>Approved incoming stock</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { id: "SI-1042", client: "Tech Imports", items: "Electronics - 300 units", time: "1 hour ago", status: "Approved" },
                      { id: "SI-1041", client: "Fashion Hub", items: "Clothing - 500 units", time: "3 hours ago", status: "Approved" },
                      { id: "SI-1040", client: "Home Goods", items: "Furniture - 50 units", time: "5 hours ago", status: "Approved" },
                    ].map((item) => (
                      <div key={item.id} className="p-3 bg-muted/50 rounded-lg">
                        <div className="flex items-start justify-between">
                          <div>
                            <p className="font-medium text-sm">{item.id}</p>
                            <p className="text-sm">{item.client}</p>
                            <p className="text-xs text-muted-foreground">{item.items}</p>
                          </div>
                          <Badge variant="default">{item.status}</Badge>
                        </div>
                        <p className="text-xs text-muted-foreground mt-2">{item.time}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Recent Stock Out</CardTitle>
                  <CardDescription>Approved outgoing stock</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { id: "SO-2031", client: "Retail Store", items: "Mixed goods - 200 units", time: "2 hours ago", status: "Approved" },
                      { id: "SO-2030", client: "Online Shop", items: "Electronics - 150 units", time: "4 hours ago", status: "Approved" },
                      { id: "SO-2029", client: "Wholesale Co", items: "Textiles - 400 units", time: "6 hours ago", status: "Approved" },
                    ].map((item) => (
                      <div key={item.id} className="p-3 bg-muted/50 rounded-lg">
                        <div className="flex items-start justify-between">
                          <div>
                            <p className="font-medium text-sm">{item.id}</p>
                            <p className="text-sm">{item.client}</p>
                            <p className="text-xs text-muted-foreground">{item.items}</p>
                          </div>
                          <Badge variant="default">{item.status}</Badge>
                        </div>
                        <p className="text-xs text-muted-foreground mt-2">{item.time}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="visits" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Visit Requests</CardTitle>
                <CardDescription>Manage warehouse visit schedules</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Request ID</TableHead>
                      <TableHead>Client</TableHead>
                      <TableHead>Warehouse</TableHead>
                      <TableHead>Requested Date</TableHead>
                      <TableHead>Purpose</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {[
                      { id: "VR-3022", client: "ABC Traders", warehouse: "W-023", date: "Jan 20, 2025", purpose: "Inspection", status: "Pending" },
                      { id: "VR-3021", client: "XYZ Corp", warehouse: "W-045", date: "Jan 21, 2025", purpose: "Stock check", status: "Approved" },
                      { id: "VR-3020", client: "PQR Ltd", warehouse: "W-012", date: "Jan 22, 2025", purpose: "Meeting", status: "Pending" },
                    ].map((visit) => (
                      <TableRow key={visit.id}>
                        <TableCell className="font-medium">{visit.id}</TableCell>
                        <TableCell>{visit.client}</TableCell>
                        <TableCell>{visit.warehouse}</TableCell>
                        <TableCell>{visit.date}</TableCell>
                        <TableCell>{visit.purpose}</TableCell>
                        <TableCell>
                          <Badge variant={visit.status === "Approved" ? "default" : "secondary"}>
                            {visit.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          {visit.status === "Pending" && (
                            <div className="flex gap-2">
                              <Button size="sm">Approve</Button>
                              <Button size="sm" variant="outline">Reject</Button>
                            </div>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="dispatchers" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Dispatcher Performance</CardTitle>
                <CardDescription>Monitor and manage dispatch team</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Today's Orders</TableHead>
                      <TableHead>Completed</TableHead>
                      <TableHead>Success Rate</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {[
                      { name: "Hassan Raza", status: "Active", orders: 12, completed: 10, rate: "95%" },
                      { name: "Ali Ahmed", status: "Active", orders: 15, completed: 13, rate: "92%" },
                      { name: "Usman Khan", status: "Break", orders: 8, completed: 7, rate: "88%" },
                    ].map((dispatcher) => (
                      <TableRow key={dispatcher.name}>
                        <TableCell className="font-medium">{dispatcher.name}</TableCell>
                        <TableCell>
                          <Badge variant={dispatcher.status === "Active" ? "default" : "secondary"}>
                            {dispatcher.status}
                          </Badge>
                        </TableCell>
                        <TableCell>{dispatcher.orders}</TableCell>
                        <TableCell>{dispatcher.completed}</TableCell>
                        <TableCell>{dispatcher.rate}</TableCell>
                        <TableCell>
                          <Button size="sm" variant="outline">View Details</Button>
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

export default ManagerDashboard;