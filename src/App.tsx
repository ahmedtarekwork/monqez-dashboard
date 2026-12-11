// react router dom
import { Navigate, Route, Routes } from "react-router-dom";

// layouts
import AppLayout from "./components/layout/AppLayout";

// pages
import DashboardPage from "./features/dashboard/pages/DashboardPage";
import FireLogsPage from "./features/fire-logs/pages/FireLogsPage";
import SensorsPage from "./features/sensors/pages/SensorsPage";
import SettingsPage from "./features/settings/pages/SettingsPage";

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<DashboardPage />} />
        <Route path="/logs" element={<FireLogsPage />} />
        <Route path="/sensors" element={<SensorsPage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
