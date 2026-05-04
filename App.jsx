import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./hooks/useAuth.js";
import { RequireAdmin } from "./components/ProtectedRoute.jsx";
import { AdminLayout } from "./components/admin/AdminLayout.jsx";

import HomePage from "./pages/HomePage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import SpotDetailPage from "./pages/SpotDetailPage.jsx";
import AddSpotPage from "./pages/AddSpotPage.jsx";
import AdminLoginPage from "./pages/AdminLoginPage.jsx";
import PlaceholderPage from "./pages/PlaceholderPage.jsx";

import DashboardPage from "./pages/admin/DashboardPage.jsx";
import ManageSpotsPage from "./pages/admin/ManageSpotsPage.jsx";
import UsersPage from "./pages/admin/UsersPage.jsx";
import ApprovalsPage from "./pages/admin/ApprovalsPage.jsx";

export default function App() {
  const auth = useAuth();

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/spots/:slug" element={<SpotDetailPage />} />
      <Route path="/add-spot" element={<AddSpotPage />} />

      <Route path="/routes" element={<PlaceholderPage title="Routes" />} />
      <Route path="/categories" element={<PlaceholderPage title="Categories" />} />
      <Route path="/about" element={<PlaceholderPage title="About Us" />} />
      <Route path="/community" element={<PlaceholderPage title="Community" />} />
      <Route path="/favorites" element={<PlaceholderPage title="My Favorites" />} />
      <Route path="/my-spots" element={<PlaceholderPage title="My Added Spots" />} />
      <Route path="/profile" element={<PlaceholderPage title="Profile" />} />
      <Route path="/settings" element={<PlaceholderPage title="Settings" />} />

      <Route path="/admin/login" element={<AdminLoginPage />} />

      <Route
        path="/admin"
        element={
          <RequireAdmin user={auth.user} loading={auth.loading} isAdmin={auth.isAdmin}>
            <AdminLayout />
          </RequireAdmin>
        }
      >
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="spots" element={<ManageSpotsPage />} />
        <Route path="users" element={<UsersPage />} />
        <Route path="approvals" element={<ApprovalsPage />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
