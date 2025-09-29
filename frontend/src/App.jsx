// src/App.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/login.jsx";
import Register from "./pages/register.jsx";
import Dashboard from "./pages/dashboard.jsx";
import Community from "./pages/community.jsx";
// import Learn from "./pages/Learn.jsx";
import ReportForm from "./components/ReportForm.jsx";
import Navbar from "./components/Navbar.jsx";
import useReportSync from "./hooks/useReportSync";

export default function App() {
  useReportSync();

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <Routes>
          <Route path="/" element={<Community />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/report" element={<ReportForm />} />
          {/* <Route path="/learn" element={<Learn />} /> */}
        </Routes>
      </div>
    </BrowserRouter>
  );
}
