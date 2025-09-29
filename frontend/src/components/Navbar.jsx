// src/components/Navbar.jsx
import { Link } from "react-router-dom";
import { isLoggedIn, getRole } from "../hooks/useAuth";

export default function Navbar() {
  return (
    <nav className="flex justify-between p-4 bg-blue-700 text-white">
      <Link to="/">🌊 Ocean Hazard</Link>
      <div className="space-x-4">
        <Link to="/community">Community</Link>
        <Link to="/report">Report</Link>
        {isLoggedIn() && getRole() === "official" && <Link to="/dashboard">Dashboard</Link>}
        {!isLoggedIn() ? (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        ) : (
          <button onClick={() => localStorage.clear()}>Logout</button>
        )}
      </div>
    </nav>
  );
}
