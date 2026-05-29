import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import DashboardLayout from './components/layout/DashboardLayout';
import NicheFinderPage from './pages/NicheFinderPage';
import TrendHijackerPage from './pages/TrendHijackerPage';
import ToolDirectoryPage from './pages/ToolDirectoryPage';
import SettingsPage from './pages/SettingsPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<DashboardLayout />}>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<NicheFinderPage />} />
          <Route path="/trends" element={<TrendHijackerPage />} />
          <Route path="/tools" element={<ToolDirectoryPage />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
