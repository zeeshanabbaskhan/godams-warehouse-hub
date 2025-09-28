import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  FileText, 
  MessageSquare, 
  ArrowUp, 
  ArrowDown, 
  Eye, 
  Truck,
  Clock,
  CheckCircle,
  XCircle,
  User,
  Calendar
} from "lucide-react";

const RequestsPage = () => {
  const requests = {
    quote: [
      {
        id: "REQ-001",
        type: "Custom Dispatching",
        description: "Complex multi-city dispatch requirement for electronics",
        status: "pending",
        createdAt: "2024-01-15",
        salesRep: {
          name: "Sarah Ahmed",
          phone: "+92 301 1234567",
          email: "sarah@godams.com"
        },
        details: "Need dispatching to 15+ cities with special handling requirements"
      },
      {
        id: "REQ-002", 
        type: "Large Storage",
        description: "Warehouse space for 5 marla requirement",
        status: "quoted",
        createdAt: "2024-01-12",
        quote: {
          amount: 35000,
          validUntil: "2024-02-12"
        },
        salesRep: {
          name: "Ahmed Hassan",
          phone: "+92 302 9876543",
          email: "ahmed@godams.com"
        }
      }
    ],
    stockInOut: [
      {
        id: "REQ-003",
        type: "Stock In",
        description: "Electronics inventory - 500 units",
        status: "approved",
        createdAt: "2024-01-18",
        approvedBy: "Manager Ali Raza",
        scheduledDate: "2024-01-20"
      },
      {
        id: "REQ-004",
        type: "Stock Out", 
        description: "Order fulfillment - 150 units to Karachi",
        status: "completed",
        createdAt: "2024-01-17",
        completedAt: "2024-01-18"
      }
    ],
    visit: [
      {
        id: "REQ-005",
        type: "Warehouse Visit",
        description: "Inspection visit for quality check",
        status: "approved",
        createdAt: "2024-01-16",
        scheduledDate: "2024-01-22",
        manager: "Ahmad Hassan"
      },
      {
        id: "REQ-006",
        type: "Manager Meeting",
        description: "Discuss expansion and additional services",
        status: "pending",
        createdAt: "2024-01-19"
      }
    ],
    dispatch: [
      {
        id: "REQ-007",
        type: "Manual Dispatch",
        description: "Urgent order to Lahore - fragile items",
        status: "dispatched",
        createdAt: "2024-01-18",
        dispatcher: "Courier A",
        trackingId: "GD-LHR-7890"
      },
      {
        id: "REQ-008",
        type: "Shopify Integration",
        description: "Auto-forward order #SP-12345",
        status: "failed",
        createdAt: "2024-01-19",
        error: "Address verification failed"
      }
    ]
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'approved':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'completed':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'quoted':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'dispatched':
        return 'bg-indigo-100 text-indigo-800 border-indigo-200';
      case 'failed':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <Clock className="h-4 w-4" />;
      case 'approved':
      case 'completed':
        return <CheckCircle className="h-4 w-4" />;
      case 'failed':
        return <XCircle className="h-4 w-4" />;
      default:
        return <FileText className="h-4 w-4" />;
    }
  };

  const RequestCard = ({ request, showQuote = false, showSalesRep = false }: any) => (
    <Card className="shadow-card border-border/50 hover:shadow-elegant transition-all duration-300">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-lg flex items-center gap-2">
              {getStatusIcon(request.status)}
              {request.id}
            </CardTitle>
            <CardDescription className="mt-1">
              {request.type}
            </CardDescription>
          </div>
          <Badge className={getStatusColor(request.status)}>
            {request.status}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm mb-4">{request.description}</p>
        
        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <span>Created: {request.createdAt}</span>
          </div>
          
          {request.scheduledDate && (
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-muted-foreground" />
              <span>Scheduled: {request.scheduledDate}</span>
            </div>
          )}
          
          {request.completedAt && (
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-green-600" />
              <span>Completed: {request.completedAt}</span>
            </div>
          )}
          
          {request.trackingId && (
            <div className="flex items-center gap-2">
              <Truck className="h-4 w-4 text-muted-foreground" />
              <span>Tracking: {request.trackingId}</span>
            </div>
          )}
          
          {request.error && (
            <div className="flex items-center gap-2">
              <XCircle className="h-4 w-4 text-red-600" />
              <span className="text-red-600">{request.error}</span>
            </div>
          )}
        </div>

        {showQuote && request.quote && (
          <div className="mt-4 p-3 bg-purple-50 rounded-lg border border-purple-200">
            <p className="font-semibold text-purple-800">
              Quote: Rs. {request.quote.amount.toLocaleString()}
            </p>
            <p className="text-sm text-purple-600">
              Valid until: {request.quote.validUntil}
            </p>
          </div>
        )}

        {showSalesRep && request.salesRep && (
          <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
            <p className="font-semibold text-blue-800 mb-2">Sales Representative</p>
            <div className="space-y-1 text-sm">
              <div className="flex items-center gap-2">
                <User className="h-3 w-3 text-blue-600" />
                <span>{request.salesRep.name}</span>
              </div>
              <div className="flex items-center gap-2">
                <span>📞</span>
                <span>{request.salesRep.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <span>✉️</span>
                <span>{request.salesRep.email}</span>
              </div>
            </div>
          </div>
        )}

        {request.status === 'quoted' && (
          <div className="mt-4 flex gap-2">
            <Button className="flex-1 bg-gradient-to-r from-primary to-primary-glow hover:from-primary-dark hover:to-primary">
              Accept Quote
            </Button>
            <Button variant="outline" className="flex-1">
              Negotiate
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Requests</h1>
          <p className="text-muted-foreground">
            Track all your warehouse and service requests
          </p>
        </div>
        <Button className="bg-gradient-to-r from-primary to-primary-glow hover:from-primary-dark hover:to-primary shadow-elegant">
          <FileText className="h-4 w-4 mr-2" />
          New Request
        </Button>
      </div>

      <Tabs defaultValue="quote" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="quote" className="flex items-center gap-2">
            <MessageSquare className="h-4 w-4" />
            Quote Requests
          </TabsTrigger>
          <TabsTrigger value="stock" className="flex items-center gap-2">
            <ArrowUp className="h-4 w-4" />
            Stock In/Out
          </TabsTrigger>
          <TabsTrigger value="visit" className="flex items-center gap-2">
            <Eye className="h-4 w-4" />
            Visit Requests
          </TabsTrigger>
          <TabsTrigger value="dispatch" className="flex items-center gap-2">
            <Truck className="h-4 w-4" />
            Dispatch Requests
          </TabsTrigger>
        </TabsList>

        <TabsContent value="quote" className="space-y-4">
          <div className="grid gap-4">
            {requests.quote.map((request) => (
              <RequestCard 
                key={request.id} 
                request={request} 
                showQuote={true} 
                showSalesRep={true} 
              />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="stock" className="space-y-4">
          <div className="grid gap-4">
            {requests.stockInOut.map((request) => (
              <RequestCard key={request.id} request={request} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="visit" className="space-y-4">
          <div className="grid gap-4">
            {requests.visit.map((request) => (
              <RequestCard key={request.id} request={request} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="dispatch" className="space-y-4">
          <div className="grid gap-4">
            {requests.dispatch.map((request) => (
              <RequestCard key={request.id} request={request} />
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default RequestsPage;