import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Login from "./features/auth/Login";
import Register from "./features/auth/Register";
import ReportForm from "./features/reports/ReportForm";
import Dashboard from "./features/dashboard/Dashboard";
import SocialTrends from "./features/social/SocialTrends";
import Alerts from "./features/alerts/Alerts";
import LandingPage from "./pages/LandingPage";
import AdminPanel from "./pages/AdminPanel";
import ProtectedRoute from "./components/ProtectedRoute";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 p-4">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/report" element={<ReportForm />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/social" element={<SocialTrends />} />
          <Route path="/alerts" element={<Alerts />} />
          <Route
            path="/admin"
            element={
              <ProtectedRoute role="admin">
                <AdminPanel />
              </ProtectedRoute>
            }
          />
        </Routes>
      </main>
    </div>
  );
}
