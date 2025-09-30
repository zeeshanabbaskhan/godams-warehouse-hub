import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { MessageSquare, FileText, TrendingUp, Clock, CheckCircle, XCircle } from "lucide-react";
import Header from "@/components/Header";

const SalesRepDashboard = () => {
  const stats = [
    { title: "Active Quotes", value: "12", icon: FileText },
    { title: "Pending Responses", value: "5", icon: Clock },
    { title: "Closed This Month", value: "18", icon: CheckCircle },
    { title: "Conversion Rate", value: "68%", icon: TrendingUp },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-primary/5">
      <Header />
      <div className="container mx-auto px-4 py-8">
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Sales Representative Dashboard</h1>
          <p className="text-muted-foreground">Manage quote requests and client communications</p>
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
        <Tabs defaultValue="active" className="space-y-4">
          <TabsList>
            <TabsTrigger value="active">Active Quotes</TabsTrigger>
            <TabsTrigger value="pending">Pending Response</TabsTrigger>
            <TabsTrigger value="closed">Closed</TabsTrigger>
            <TabsTrigger value="messages">Messages</TabsTrigger>
          </TabsList>

          <TabsContent value="active" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Active Quote Requests</CardTitle>
                <CardDescription>Quotes currently in progress</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Request ID</TableHead>
                      <TableHead>Client</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Submitted</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {[
                      { id: "QR-1243", client: "ABC Traders", type: "Custom Dispatch", date: "2 hours ago", status: "In Review" },
                      { id: "QR-1244", client: "XYZ Corporation", type: "Large Storage", date: "5 hours ago", status: "Quote Sent" },
                      { id: "QR-1245", client: "PQR Enterprises", type: "Custom Dispatch", date: "1 day ago", status: "Negotiating" },
                    ].map((quote) => (
                      <TableRow key={quote.id}>
                        <TableCell className="font-medium">{quote.id}</TableCell>
                        <TableCell>{quote.client}</TableCell>
                        <TableCell>{quote.type}</TableCell>
                        <TableCell className="text-muted-foreground">{quote.date}</TableCell>
                        <TableCell>
                          <Badge variant="secondary">{quote.status}</Badge>
                        </TableCell>
                        <TableCell>
                          <Button size="sm">View Details</Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="pending" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Pending Client Responses</CardTitle>
                <CardDescription>Waiting for client feedback</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { id: "QR-1240", client: "Tech Solutions Ltd", quote: "Rs. 45,000/month", sent: "3 days ago" },
                    { id: "QR-1238", client: "Fashion House", quote: "Rs. 12,500/month", sent: "5 days ago" },
                  ].map((item) => (
                    <div key={item.id} className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                      <div>
                        <p className="font-medium">{item.client}</p>
                        <p className="text-sm text-muted-foreground">Quote: {item.quote}</p>
                        <p className="text-xs text-muted-foreground">Sent {item.sent}</p>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">
                          <MessageSquare className="h-4 w-4 mr-2" />
                          Follow Up
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="closed" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Closed Quotes</CardTitle>
                <CardDescription>Completed quote requests</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Request ID</TableHead>
                      <TableHead>Client</TableHead>
                      <TableHead>Quote Amount</TableHead>
                      <TableHead>Outcome</TableHead>
                      <TableHead>Date Closed</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {[
                      { id: "QR-1235", client: "Global Imports", amount: "Rs. 85,000", outcome: "Accepted", date: "Jan 15, 2025" },
                      { id: "QR-1230", client: "Local Goods", amount: "Rs. 22,000", outcome: "Declined", date: "Jan 12, 2025" },
                      { id: "QR-1228", client: "Export Co", amount: "Rs. 95,000", outcome: "Accepted", date: "Jan 10, 2025" },
                    ].map((quote) => (
                      <TableRow key={quote.id}>
                        <TableCell className="font-medium">{quote.id}</TableCell>
                        <TableCell>{quote.client}</TableCell>
                        <TableCell>{quote.amount}</TableCell>
                        <TableCell>
                          <Badge variant={quote.outcome === "Accepted" ? "default" : "secondary"}>
                            {quote.outcome === "Accepted" ? <CheckCircle className="h-3 w-3 mr-1" /> : <XCircle className="h-3 w-3 mr-1" />}
                            {quote.outcome}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-muted-foreground">{quote.date}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="messages" className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <Card className="lg:col-span-1">
                <CardHeader>
                  <CardTitle>Conversations</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {[
                      { client: "ABC Traders", unread: 2, time: "10 mins ago" },
                      { client: "XYZ Corporation", unread: 0, time: "1 hour ago" },
                      { client: "PQR Enterprises", unread: 1, time: "3 hours ago" },
                    ].map((conv) => (
                      <div key={conv.client} className="p-3 bg-muted/50 rounded-lg hover:bg-muted cursor-pointer">
                        <div className="flex items-center justify-between">
                          <p className="font-medium text-sm">{conv.client}</p>
                          {conv.unread > 0 && (
                            <Badge variant="default" className="h-5 w-5 p-0 flex items-center justify-center">
                              {conv.unread}
                            </Badge>
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground">{conv.time}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle>Chat with ABC Traders</CardTitle>
                  <CardDescription>Quote Request QR-1243</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="h-[300px] bg-muted/30 rounded-lg p-4 overflow-y-auto">
                      <div className="space-y-3">
                        <div className="bg-background p-3 rounded-lg max-w-[80%]">
                          <p className="text-sm">Hello, I need a quote for custom dispatching services.</p>
                          <p className="text-xs text-muted-foreground mt-1">Client - 2 hours ago</p>
                        </div>
                        <div className="bg-primary/10 p-3 rounded-lg max-w-[80%] ml-auto">
                          <p className="text-sm">Thank you for your inquiry! I'll need some details about your requirements.</p>
                          <p className="text-xs text-muted-foreground mt-1">You - 1 hour ago</p>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Textarea placeholder="Type your message..." className="min-h-[80px]" />
                      <Button>Send</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
      </div>
    </div>
  );
};

export default SalesRepDashboard;