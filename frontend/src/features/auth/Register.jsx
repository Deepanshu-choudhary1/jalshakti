// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import api from "../../services/api";

// export default function Register() {
//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     password: "",
//     role: "citizen",
//   });
//   const [loading, setLoading] = useState(false);
//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setForm((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     try {
//       const res = await api.post("/auth/register", form);
//       const { token, role } = res.data; // Assume backend returns token & role

//       if (role === "admin") {
//         // Admin goes to admin panel
//         navigate("/admin");
//       } else {
//         // Store token and role for other users
//         localStorage.setItem("token", token);
//         localStorage.setItem("role", role);
//         navigate("/community");
//       }
//     } catch (err) {
//       const message =
//         err.response?.data?.message || err.message || "Registration failed";
//       alert(message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-ocean-dark to-ocean px-4">
//       <form
//         onSubmit={handleSubmit}
//         className="bg-white p-8 rounded-xl shadow-md w-full max-w-md space-y-6"
//       >
//         <h2 className="text-2xl font-bold text-center text-ocean-dark">
//           Create Account
//         </h2>

//         <input
//           type="text"
//           name="name"
//           placeholder="Full Name"
//           value={form.name}
//           onChange={handleChange}
//           className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-ocean-dark"
//           required
//         />

//         <input
//           type="email"
//           name="email"
//           placeholder="Email"
//           value={form.email}
//           onChange={handleChange}
//           className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-ocean-dark"
//           required
//         />

//         <input
//           type="password"
//           name="password"
//           placeholder="Password"
//           value={form.password}
//           onChange={handleChange}
//           className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-ocean-dark"
//           required
//         />

//         <select
//           name="role"
//           value={form.role}
//           onChange={handleChange}
//           className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-ocean-dark"
//         >
//           <option value="citizen">Citizen Reporter</option>
//           <option value="official">Official (DMA)</option>
//           <option value="analyst">Analyst / Researcher</option>
//           <option value="admin">Admin</option>
//         </select>

//         <button
//           type="submit"
//           disabled={loading}
//           className="w-full bg-ocean-dark text-white py-3 rounded-lg hover:bg-ocean-light disabled:opacity-50 disabled:cursor-not-allowed transition"
//         >
//           {loading ? "Registering..." : "Sign Up"}
//         </button>
//       </form>
//     </div>
//   );
// }

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "citizen",
  });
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
      // Get existing users from localStorage
      const users = JSON.parse(localStorage.getItem("users") || "[]");

      // Check if email already exists
      if (users.some((u) => u.email === form.email)) {
        alert("Email already registered");
        setLoading(false);
        return;
      }

      // Save new user
      users.push(form);
      localStorage.setItem("users", JSON.stringify(users));

      // // Store fake token and role for non-admin users
      // if (form.role === "admin") {
      //   navigate("/admin");
      // } else {
      //   localStorage.setItem("token", "fake-jwt-token");
      //   localStorage.setItem("role", form.role);
      //   navigate("/community");
      // }

      setLoading(false);
    }, 800); // simulate network delay
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-ocean-dark to-ocean px-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-xl shadow-md w-full max-w-md space-y-6"
      >
        <h2 className="text-2xl font-bold text-center text-ocean-dark">
          Create Account
        </h2>

        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-ocean-dark"
          required
        />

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

        <select
          name="role"
          value={form.role}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-ocean-dark"
        >
          <option value="citizen">Citizen Reporter</option>
          <option value="official">Official (DMA)</option>
          <option value="analyst">Analyst / Researcher</option>
          <option value="admin">Admin</option>
        </select>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-ocean-dark text-white py-3 rounded-lg hover:bg-ocean-light disabled:opacity-50 disabled:cursor-not-allowed transition"
        >
          {loading ? "Registering..." : "Sign Up"}
        </button>
      </form>
    </div>
  );
}

