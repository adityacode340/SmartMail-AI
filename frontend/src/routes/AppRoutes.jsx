import { Routes, Route, Navigate } from "react-router-dom";
import MainLayout from "../components/layout/MainLayout";
import Dashboard from "../pages/Dashboard";
import Inbox from "../pages/Inbox";
import AIInsights from "../pages/AIInsights";
import InsightsOverview from "../pages/InsightsOverview";
import Analytics from "../pages/Analytics";
import History from "../pages/History";
import Settings from "../pages/Settings";

function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/inbox" element={<Inbox />} />
        <Route path="/insights" element={<InsightsOverview />} />
        <Route path="/insights/:id" element={<AIInsights />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/history" element={<History />} />
        <Route path="/settings" element={<Settings />} />
      </Route>

      {/* Redirect root to dashboard */}
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}

export default AppRoutes;
