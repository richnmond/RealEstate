import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandlordLayout from "./components/LandlordLayout";
import TenantLayout from "./components/TenantLayout";
import AdminLayout from "./components/AdminLayout";
import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login";

// Landlord Pages
import LandlordDashboard from "./pages/landlord/Dashboard";
import Properties from "./pages/landlord/Properties";
import TenantManagement from "./pages/landlord/TenantManagement";
import LeaseManagement from "./pages/landlord/LeaseManagement";
import FinancialReports from "./pages/landlord/FinancialReports";
import MaintenanceRequests from "./pages/landlord/MaintenanceRequests";

// Tenant Pages
import TenantDashboard from "./pages/tenant/Dashboard";
import PayRent from "./pages/tenant/PayRent";
import SubmitMaintenance from "./pages/tenant/SubmitMaintenance";
import LeaseDetails from "./pages/tenant/LeaseDetails";
import Messages from "./pages/tenant/Messages";

// Admin Pages
import AdminDashboard from "./pages/admin/Dashboard";
import UserManagement from "./pages/admin/UserManagement";
import SystemReports from "./pages/admin/SystemReports";
import PlatformSettings from "./pages/admin/PlatformSettings";

import NotFound from "./pages/NotFound";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />

        {/* Landlord Routes */}
        <Route path="/landlord" element={<LandlordLayout />}>
          <Route index element={<LandlordDashboard />} />
          <Route path="properties" element={<Properties />} />
          <Route path="tenants" element={<TenantManagement />} />
          <Route path="leases" element={<LeaseManagement />} />
          <Route path="finances" element={<FinancialReports />} />
          <Route path="maintenance" element={<MaintenanceRequests />} />
        </Route>

        {/* Tenant Routes */}
        <Route path="/tenant" element={<TenantLayout />}>
          <Route index element={<TenantDashboard />} />
          <Route path="pay-rent" element={<PayRent />} />
          <Route path="maintenance" element={<SubmitMaintenance />} />
          <Route path="lease" element={<LeaseDetails />} />
          <Route path="messages" element={<Messages />} />
        </Route>

        {/* Admin Routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="users" element={<UserManagement />} />
          <Route path="reports" element={<SystemReports />} />
          <Route path="settings" element={<PlatformSettings />} />
        </Route>

        {/* IMPORTANT: DO NOT place any routes below this. */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;