import { useState } from "react";
import { NavLink, useLocation, Outlet } from "react-router-dom";
import { 
  Package, 
  Building, 
  FileText, 
  CreditCard, 
  Settings, 
  Users, 
  Truck, 
  BarChart3,
  Home,
  Plus,
  Eye,
  ClipboardList,
  UserCheck,
  Shield,
  MessageSquare
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";
import { Badge } from "@/components/ui/badge";

const DashboardLayout = () => {
  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-gradient-to-br from-background via-muted/20 to-primary/5">
        <AppSidebar />
        <main className="flex-1">
          <header className="h-16 flex items-center border-b border-border/50 bg-background/95 backdrop-blur-md px-6">
            <SidebarTrigger className="mr-4" />
            <div className="flex items-center gap-2">
              <div className="bg-gradient-to-r from-primary to-primary-glow p-2 rounded-lg shadow-elegant">
                <Package className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
                Godams Dashboard
              </span>
            </div>
          </header>
          <div className="p-6">
            <Outlet />
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
};

function AppSidebar() {
  const { state } = useSidebar();
  const location = useLocation();
  const currentPath = location.pathname;
  const isCollapsed = state === "collapsed";

  const isActive = (path: string) => currentPath === path || currentPath.startsWith(path + '/');

  const mainItems = [
    { title: "Dashboard", url: "/dashboard", icon: Home },
    { title: "My Warehouses", url: "/dashboard/warehouses", icon: Building },
    { title: "Add Subscription", url: "/plans", icon: Plus },
    { title: "Requests", url: "/dashboard/requests", icon: FileText },
    { title: "Payment History", url: "/dashboard/payments", icon: CreditCard },
  ];

  const warehouseItems = [
    { title: "Inventory", url: "/dashboard/warehouse/inventory", icon: Package },
    { title: "Stock In", url: "/dashboard/warehouse/stock-in", icon: ClipboardList },
    { title: "Stock Out", url: "/dashboard/warehouse/stock-out", icon: Truck },
    { title: "Request Visit", url: "/dashboard/warehouse/visit", icon: Eye },
  ];

  const adminItems = [
    { title: "Admin Dashboard", url: "/admin/dashboard", icon: Shield },
    { title: "Sales Rep Panel", url: "/admin/sales", icon: MessageSquare },
    { title: "Manager Panel", url: "/admin/manager", icon: UserCheck },
    { title: "Dispatcher Panel", url: "/admin/dispatcher", icon: Truck },
  ];

  const providerItems = [
    { title: "Provider Dashboard", url: "/provider/dashboard", icon: BarChart3 },
    { title: "My Warehouses", url: "/provider/warehouses", icon: Building },
    { title: "Earnings", url: "/provider/earnings", icon: CreditCard },
  ];

  const getNavCls = (isActive: boolean) =>
    `flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-300 ${
      isActive
        ? "bg-primary text-primary-foreground shadow-elegant"
        : "text-muted-foreground hover:text-foreground hover:bg-muted"
    }`;

  return (
    <Sidebar collapsible="icon">
      <SidebarContent>
        {/* Main Navigation */}
        <SidebarGroup>
          <SidebarGroupLabel>Main</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {mainItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                  <NavLink to={item.url} className={getNavCls(isActive(item.url))}>
                      <item.icon className="h-4 w-4 flex-shrink-0" />
                      {!isCollapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Warehouse Management */}
        <SidebarGroup>
          <SidebarGroupLabel>Warehouse Operations</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {warehouseItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink to={item.url} className={getNavCls(isActive(item.url))}>
                      <item.icon className="h-4 w-4 flex-shrink-0" />
                      {!isCollapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Admin Panel */}
        <SidebarGroup>
          <SidebarGroupLabel>
            Admin Panel
            {!isCollapsed && <Badge variant="secondary" className="ml-2">Admin</Badge>}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {adminItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink to={item.url} className={getNavCls(isActive(item.url))}>
                      <item.icon className="h-4 w-4 flex-shrink-0" />
                      {!isCollapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Provider Panel */}
        <SidebarGroup>
          <SidebarGroupLabel>
            Provider Panel
            {!isCollapsed && <Badge variant="outline" className="ml-2">Provider</Badge>}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {providerItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink to={item.url} className={getNavCls(isActive(item.url))}>
                      <item.icon className="h-4 w-4 flex-shrink-0" />
                      {!isCollapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}

export default DashboardLayout;