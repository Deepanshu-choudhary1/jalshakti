// src/pages/register.jsx
import { useState } from "react";
import api from "../utils/api";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await api.post("/auth/register", form);
      alert("Registration successful! You can now login.");
    } catch (err) {
      alert("Registration failed");
    }
  };

  return (
    <form onSubmit={handleRegister} className="max-w-sm mx-auto mt-10 space-y-4 bg-white p-6 rounded shadow">
      <input className="w-full p-2 border rounded" placeholder="Name" onChange={(e) => setForm({ ...form, name: e.target.value })} />
      <input className="w-full p-2 border rounded" placeholder="Email" onChange={(e) => setForm({ ...form, email: e.target.value })} />
      <input className="w-full p-2 border rounded" type="password" placeholder="Password" onChange={(e) => setForm({ ...form, password: e.target.value })} />
      <button type="submit" className="w-full bg-green-600 text-white py-2 rounded">
        Register
      </button>
    </form>
  );
}
