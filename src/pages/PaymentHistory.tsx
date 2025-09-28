import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  CreditCard, 
  Download, 
  FileText, 
  Calendar,
  CheckCircle,
  Clock,
  XCircle,
  Filter
} from "lucide-react";

const PaymentHistory = () => {
  const paymentHistory = [
    {
      id: "PAY-001",
      invoiceId: "INV-2024-001",
      warehouseId: "GD-LHR-001",
      plan: "Storage + Dispatching",
      amount: 7500,
      status: "paid",
      paymentDate: "2024-01-15",
      dueDate: "2024-01-15",
      billingPeriod: "January 2024",
      paymentMethod: "Bank Transfer"
    },
    {
      id: "PAY-002", 
      invoiceId: "INV-2024-002",
      warehouseId: "GD-KHI-003",
      plan: "Basic Storage",
      amount: 6000,
      status: "paid",
      paymentDate: "2024-01-20",
      dueDate: "2024-01-20",
      billingPeriod: "January 2024", 
      paymentMethod: "Online Banking"
    },
    {
      id: "PAY-003",
      invoiceId: "INV-2024-003",
      warehouseId: "GD-LHR-001",
      plan: "Storage + Dispatching",
      amount: 7500,
      status: "pending",
      paymentDate: null,
      dueDate: "2024-02-15",
      billingPeriod: "February 2024",
      paymentMethod: null
    },
    {
      id: "PAY-004",
      invoiceId: "INV-2023-050",
      warehouseId: "GD-LHR-001", 
      plan: "Storage + Dispatching",
      amount: 7500,
      status: "paid",
      paymentDate: "2023-12-15",
      dueDate: "2023-12-15",
      billingPeriod: "December 2023",
      paymentMethod: "Bank Transfer"
    },
    {
      id: "PAY-005",
      invoiceId: "INV-2023-048",
      warehouseId: "GD-KHI-003",
      plan: "Basic Storage",
      amount: 6000,
      status: "overdue",
      paymentDate: null,
      dueDate: "2023-11-20",
      billingPeriod: "November 2023",
      paymentMethod: null
    }
  ];

  const upcomingPayments = [
    {
      warehouseId: "GD-LHR-001",
      plan: "Storage + Dispatching",
      amount: 7500,
      dueDate: "2024-03-15",
      billingPeriod: "March 2024"
    },
    {
      warehouseId: "GD-KHI-003", 
      plan: "Basic Storage",
      amount: 6000,
      dueDate: "2024-03-20",
      billingPeriod: "March 2024"
    }
  ];

  const paymentSummary = {
    totalPaid: 34500,
    pendingAmount: 13500,
    overdueAmount: 6000,
    nextPaymentDue: "2024-02-15"
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200'; 
      case 'overdue':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'paid':
        return <CheckCircle className="h-4 w-4" />;
      case 'pending':
        return <Clock className="h-4 w-4" />;
      case 'overdue':
        return <XCircle className="h-4 w-4" />;
      default:
        return <FileText className="h-4 w-4" />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <CreditCard className="h-8 w-8 text-primary" />
            Payment History
          </h1>
          <p className="text-muted-foreground">
            Track your payments and manage billing information
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Filter className="h-4 w-4 mr-2" />
            Filter
          </Button>
          <Button className="bg-gradient-to-r from-primary to-primary-glow hover:from-primary-dark hover:to-primary shadow-elegant">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Payment Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="shadow-card border-border/50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Paid</p>
                <p className="text-2xl font-bold text-green-600">
                  Rs. {paymentSummary.totalPaid.toLocaleString()}
                </p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-card border-border/50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Pending Amount</p>
                <p className="text-2xl font-bold text-yellow-600">
                  Rs. {paymentSummary.pendingAmount.toLocaleString()}
                </p>
              </div>
              <Clock className="h-8 w-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-card border-border/50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Overdue Amount</p>
                <p className="text-2xl font-bold text-red-600">
                  Rs. {paymentSummary.overdueAmount.toLocaleString()}
                </p>
              </div>
              <XCircle className="h-8 w-8 text-red-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-card border-border/50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Next Payment</p>
                <p className="text-lg font-bold">
                  {paymentSummary.nextPaymentDue}
                </p>
              </div>
              <Calendar className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="history" className="space-y-6">
        <TabsList>
          <TabsTrigger value="history">Payment History</TabsTrigger>
          <TabsTrigger value="upcoming">Upcoming Payments</TabsTrigger>
        </TabsList>

        <TabsContent value="history" className="space-y-4">
          <div className="space-y-4">
            {paymentHistory.map((payment) => (
              <Card key={payment.id} className="shadow-card border-border/50 hover:shadow-elegant transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2">
                        {getStatusIcon(payment.status)}
                        <div>
                          <p className="font-semibold">{payment.invoiceId}</p>
                          <p className="text-sm text-muted-foreground">{payment.warehouseId}</p>
                        </div>
                      </div>
                      <div>
                        <p className="font-medium">{payment.plan}</p>
                        <p className="text-sm text-muted-foreground">{payment.billingPeriod}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Due Date</p>
                        <p className="font-medium">{payment.dueDate}</p>
                      </div>
                      {payment.paymentDate && (
                        <div>
                          <p className="text-sm text-muted-foreground">Paid Date</p>
                          <p className="font-medium">{payment.paymentDate}</p>
                        </div>
                      )}
                      {payment.paymentMethod && (
                        <div>
                          <p className="text-sm text-muted-foreground">Method</p>
                          <p className="font-medium">{payment.paymentMethod}</p>
                        </div>
                      )}
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-2xl font-bold">
                          Rs. {payment.amount.toLocaleString()}
                        </p>
                        <Badge className={getStatusColor(payment.status)}>
                          {payment.status}
                        </Badge>
                      </div>
                      <div className="flex flex-col gap-2">
                        <Button size="sm" variant="outline">
                          <Download className="h-3 w-3 mr-1" />
                          Invoice
                        </Button>
                        {payment.status === 'pending' && (
                          <Button size="sm" className="bg-gradient-to-r from-primary to-primary-glow hover:from-primary-dark hover:to-primary">
                            Pay Now
                          </Button>
                        )}
                        {payment.status === 'overdue' && (
                          <Button size="sm" className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white">
                            Pay Overdue
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="upcoming" className="space-y-4">
          <Card className="shadow-card border-border/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5 text-primary" />
                Upcoming Payments
              </CardTitle>
              <CardDescription>
                Scheduled payments for your active warehouse subscriptions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {upcomingPayments.map((payment, index) => (
                  <div key={index} className="flex items-center justify-between p-4 rounded-lg border border-border/50 bg-blue-50">
                    <div className="flex items-center gap-4">
                      <Calendar className="h-5 w-5 text-blue-600" />
                      <div>
                        <p className="font-semibold">{payment.warehouseId}</p>
                        <p className="text-sm text-muted-foreground">{payment.plan}</p>
                        <p className="text-sm text-muted-foreground">{payment.billingPeriod}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Due Date</p>
                        <p className="font-medium text-blue-800">{payment.dueDate}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-xl font-bold">
                          Rs. {payment.amount.toLocaleString()}
                        </p>
                      </div>
                      <Button className="bg-gradient-to-r from-primary to-primary-glow hover:from-primary-dark hover:to-primary">
                        Pay Early
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-card border-border/50">
            <CardHeader>
              <CardTitle>Auto-Payment Setup</CardTitle>
              <CardDescription>
                Set up automatic payments to never miss a due date
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between p-4 rounded-lg border border-border/50">
                <div>
                  <p className="font-medium">Enable Auto-Payment</p>
                  <p className="text-sm text-muted-foreground">
                    Automatically pay your warehouse subscriptions on due date
                  </p>
                </div>
                <Button className="bg-gradient-to-r from-accent to-accent-light hover:from-accent-dark hover:to-accent">
                  Setup Auto-Pay
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default PaymentHistory;