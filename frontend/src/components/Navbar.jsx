import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="bg-ocean-dark text-white p-4 flex justify-between items-center">
      <h1 className="text-xl font-bold">🌊 Tarangini</h1>
      <div className="flex items-center gap-4">
        <Link to="/">Home</Link>
        {/* <Link to="/community">Community</Link> */}
        <Link to="/dashboard">Dashboard</Link>
            <Link to="/social">Social</Link>
            <Link to="/alerts">Alerts</Link>
        {user?.role === "official" || user?.role === "analyst" ? (
          <>
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/social">Social</Link>
            
            <Link to="/alerts">Alerts</Link>
          </>
        ) : null}
        {user?.role === "admin" && <Link to="/admin">Admin</Link>}
        {user ? (
          <button onClick={logout}>Logout</button>
        ) : (
          <Link to="/login">Login</Link>
        )}
        <LanguageSwitcher />
      </div>
    </nav>
  );
}
