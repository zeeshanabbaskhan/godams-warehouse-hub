import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ShoppingBag, Package, CheckCircle, AlertCircle } from "lucide-react";
import Header from "@/components/Header";
import { useState } from "react";

const IntegrationSettings = () => {
  const [shopifyEnabled, setShopifyEnabled] = useState(false);
  const [darazEnabled, setDarazEnabled] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-primary/5">
      <Header />
      <div className="container mx-auto px-4 py-8">
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Integration Settings</h1>
          <p className="text-muted-foreground">Connect your e-commerce platforms for automatic order forwarding</p>
        </div>

        <Tabs defaultValue="shopify" className="space-y-4">
          <TabsList>
            <TabsTrigger value="shopify">Shopify</TabsTrigger>
            <TabsTrigger value="daraz">Daraz</TabsTrigger>
            <TabsTrigger value="status">Integration Status</TabsTrigger>
          </TabsList>

          <TabsContent value="shopify" className="space-y-4">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <ShoppingBag className="h-5 w-5" />
                      Shopify Integration
                    </CardTitle>
                    <CardDescription>
                      Connect your Shopify store to automatically forward orders to dispatchers
                    </CardDescription>
                  </div>
                  <Switch
                    checked={shopifyEnabled}
                    onCheckedChange={setShopifyEnabled}
                  />
                </div>
              </CardHeader>

              <CardContent>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="shopify-store">Store URL</Label>
                    <Input
                      id="shopify-store"
                      placeholder="yourstore.myshopify.com"
                      disabled={!shopifyEnabled}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="shopify-api">API Key</Label>
                    <Input
                      id="shopify-api"
                      type="password"
                      placeholder="shpat_xxxxxxxxxxxxx"
                      disabled={!shopifyEnabled}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="shopify-secret">API Secret</Label>
                    <Input
                      id="shopify-secret"
                      type="password"
                      placeholder="shpss_xxxxxxxxxxxxx"
                      disabled={!shopifyEnabled}
                    />
                  </div>

                  <div className="p-4 bg-muted/50 rounded-lg">
                    <h4 className="font-medium mb-2">How it works:</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Orders from your Shopify store are automatically synced</li>
                      <li>• Orders are distributed equally among available dispatchers</li>
                      <li>• Real-time status updates are sent back to your store</li>
                      <li>• Tracking information is automatically added to orders</li>
                    </ul>
                  </div>

                  <Button disabled={!shopifyEnabled} className="w-full">
                    Test Connection
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="daraz" className="space-y-4">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Package className="h-5 w-5" />
                      Daraz Integration
                    </CardTitle>
                    <CardDescription>
                      Connect your Daraz seller account to automatically forward orders
                    </CardDescription>
                  </div>
                  <Switch
                    checked={darazEnabled}
                    onCheckedChange={setDarazEnabled}
                  />
                </div>
              </CardHeader>

              <CardContent>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="daraz-email">Seller Email</Label>
                    <Input
                      id="daraz-email"
                      type="email"
                      placeholder="your@email.com"
                      disabled={!darazEnabled}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="daraz-api">API Key</Label>
                    <Input
                      id="daraz-api"
                      type="password"
                      placeholder="Enter your Daraz API key"
                      disabled={!darazEnabled}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="daraz-secret">API Secret</Label>
                    <Input
                      id="daraz-secret"
                      type="password"
                      placeholder="Enter your Daraz API secret"
                      disabled={!darazEnabled}
                    />
                  </div>

                  <div className="p-4 bg-muted/50 rounded-lg">
                    <h4 className="font-medium mb-2">How it works:</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• New orders are fetched from Daraz automatically</li>
                      <li>• Orders are assigned to dispatchers in round-robin fashion</li>
                      <li>• Order status is updated in real-time on Daraz</li>
                      <li>• Shipping information is synced automatically</li>
                    </ul>
                  </div>

                  <Button disabled={!darazEnabled} className="w-full">
                    Test Connection
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="status" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <ShoppingBag className="h-5 w-5" />
                    Shopify Status
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Connection Status</span>
                      <Badge variant={shopifyEnabled ? "default" : "secondary"}>
                        {shopifyEnabled ? (
                          <>
                            <CheckCircle className="h-3 w-3 mr-1" />
                            Connected
                          </>
                        ) : (
                          <>
                            <AlertCircle className="h-3 w-3 mr-1" />
                            Not Connected
                          </>
                        )}
                      </Badge>
                    </div>
                    {shopifyEnabled && (
                      <>
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Orders Synced Today</span>
                          <span className="font-medium">24</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Last Sync</span>
                          <span className="text-muted-foreground text-sm">5 mins ago</span>
                        </div>
                      </>
                    )}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Package className="h-5 w-5" />
                    Daraz Status
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Connection Status</span>
                      <Badge variant={darazEnabled ? "default" : "secondary"}>
                        {darazEnabled ? (
                          <>
                            <CheckCircle className="h-3 w-3 mr-1" />
                            Connected
                          </>
                        ) : (
                          <>
                            <AlertCircle className="h-3 w-3 mr-1" />
                            Not Connected
                          </>
                        )}
                      </Badge>
                    </div>
                    {darazEnabled && (
                      <>
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Orders Synced Today</span>
                          <span className="font-medium">18</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Last Sync</span>
                          <span className="text-muted-foreground text-sm">12 mins ago</span>
                        </div>
                      </>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>

            {(shopifyEnabled || darazEnabled) && (
              <Card>
                <CardHeader>
                  <CardTitle>Recent Synchronized Orders</CardTitle>
                  <CardDescription>Orders automatically forwarded to dispatchers</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { id: "SH-1234", platform: "Shopify", items: "3 items", dispatcher: "Hassan Raza", time: "5 mins ago" },
                      { id: "DZ-5678", platform: "Daraz", items: "2 items", dispatcher: "Ali Ahmed", time: "12 mins ago" },
                      { id: "SH-1235", platform: "Shopify", items: "1 item", dispatcher: "Usman Khan", time: "18 mins ago" },
                    ].map((order) => (
                      <div key={order.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                        <div>
                          <p className="font-medium text-sm">{order.id}</p>
                          <p className="text-xs text-muted-foreground">
                            {order.platform} • {order.items} • Assigned to {order.dispatcher}
                          </p>
                        </div>
                        <span className="text-xs text-muted-foreground">{order.time}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>
      </div>
    </div>
  );
};

export default IntegrationSettings;