import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Plans from "./pages/Plans";
import B2BMarketplace from "./pages/B2BMarketplace";
import DashboardLayout from "./components/DashboardLayout";
import WarehouseDashboard from "./pages/WarehouseDashboard";
import RequestsPage from "./pages/RequestsPage";
import AdminDashboard from "./pages/AdminDashboard";
import ProviderDashboard from "./pages/ProviderDashboard";
import PaymentHistory from "./pages/PaymentHistory";
import DirectorDashboard from "./pages/DirectorDashboard";
import SalesRepDashboard from "./pages/SalesRepDashboard";
import ManagerDashboard from "./pages/ManagerDashboard";
import DispatcherDashboard from "./pages/DispatcherDashboard";
import WarehouseSelection from "./pages/WarehouseSelection";
import IntegrationSettings from "./pages/IntegrationSettings";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/plans" element={<Plans />} />
          <Route path="/b2b" element={<B2BMarketplace />} />
          <Route path="/warehouse-selection" element={<WarehouseSelection />} />
          <Route path="/integrations" element={<IntegrationSettings />} />
          
          {/* Dashboard Routes with Sidebar Layout */}
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="requests" element={<RequestsPage />} />
            <Route path="payments" element={<PaymentHistory />} />
            <Route path="warehouse/:warehouseId" element={<WarehouseDashboard />} />
          </Route>
          
          {/* Admin Routes */}
          <Route path="/admin" element={<DashboardLayout />}>
            <Route path="dashboard" element={<AdminDashboard />} />
          </Route>
          
          {/* Provider Routes */}
          <Route path="/provider" element={<DashboardLayout />}>
            <Route path="dashboard" element={<ProviderDashboard />} />
          </Route>
          
          {/* Role-specific Dashboards */}
          <Route path="/director" element={<DirectorDashboard />} />
          <Route path="/sales-rep" element={<SalesRepDashboard />} />
          <Route path="/manager" element={<ManagerDashboard />} />
          <Route path="/dispatcher" element={<DispatcherDashboard />} />
          
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
