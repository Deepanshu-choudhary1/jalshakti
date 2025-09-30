// import React from "react";
// import { useState } from "react";
// import api from "../../services/api";
// import { useNavigate } from "react-router-dom";

// export default function Login() {
//   const [form, setForm] = useState({ email: "", password: "" });
//   const navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const res = await api.post("/auth/login", form);
//       localStorage.setItem("token", res.data.token);
//       localStorage.setItem("role", res.data.role);

//       // Redirect based on role
//       if (res.data.role === "citizen") navigate("/report");
//       else if (res.data.role === "official") navigate("/dashboard");
//       else if (res.data.role === "analyst") navigate("/social");
//       else if (res.data.role === "admin") navigate("/admin");
//     } catch (err) {
//       alert("Login failed: " + err.response?.data?.message);
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-ocean-dark to-ocean">
//       <form
//         onSubmit={handleSubmit}
//         className="bg-white p-8 rounded-xl shadow-md w-full max-w-md space-y-4"
//       >
//         <h2 className="text-2xl font-bold text-center text-ocean-dark">Login</h2>
//         <input
//           type="email"
//           placeholder="Email"
//           className="w-full border rounded p-2"
//           onChange={(e) => setForm({ ...form, email: e.target.value })}
//         />
//         <input
//           type="password"
//           placeholder="Password"
//           className="w-full border rounded p-2"
//           onChange={(e) => setForm({ ...form, password: e.target.value })}
//         />
//         <button
//           type="submit"
//           className="w-full bg-ocean-dark text-white py-2 rounded hover:bg-ocean-light"
//         >
//           Login
//         </button>
//       </form>
//     </div>
//   );
// }

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      // Get mock users from localStorage
      const users = JSON.parse(localStorage.getItem("users") || "[]");

      // Check if user exists
      const user = users.find(
        (u) => u.email === form.email && u.password === form.password
      );

      if (user) {
        // Save fake token and role
        localStorage.setItem("token", "fake-jwt-token");
        localStorage.setItem("role", user.role);

        // Redirect based on role
        if (user.role === "admin") navigate("/admin");
        else navigate("/community");
      } else {
        alert("Invalid email or password");
      }

      setLoading(false);
    }, 800); // simulate network delay
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-ocean-dark to-ocean px-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-xl shadow-md w-full max-w-md space-y-6"
      >
        <h2 className="text-2xl font-bold text-center text-ocean-dark">Login</h2>

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-ocean-dark"
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-ocean-dark"
          required
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-ocean-dark text-white py-3 rounded-lg hover:bg-ocean-light disabled:opacity-50 disabled:cursor-not-allowed transition"
        >
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
  );
}
