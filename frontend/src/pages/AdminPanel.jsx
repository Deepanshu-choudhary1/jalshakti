// import React from "react";
// import { useEffect, useState } from "react";
// import api from "../services/api";
// import {
//   LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer,
//   PieChart, Pie, Cell, Legend
// } from "recharts";

// export default function AdminPanel() {
//   const [users, setUsers] = useState([]);
//   const [hazards, setHazards] = useState([]);
//   const [thresholds, setThresholds] = useState({ flood: 50, storm: 30, spill: 10 });
//   const [stats, setStats] = useState({ reports: [], roles: [] });

//   useEffect(() => {
//     api.get("/admin/users").then((res) => setUsers(res.data));
//     api.get("/admin/hazards").then((res) => setHazards(res.data));
//     api.get("/admin/stats").then((res) => setStats(res.data));
//   }, []);

//   const updateRole = async (id, role) => {
//     await api.post("/admin/users/role", { id, role });
//     setUsers(users.map((u) => (u.id === id ? { ...u, role } : u)));
//   };

//   const deleteReport = async (reportId) => {
//     await api.post("/admin/moderate", { reportId });
//     alert("Report removed");
//   };

//   const updateThresholds = async () => {
//     await api.post("/admin/thresholds", thresholds);
//     alert("Thresholds updated");
//   };

//   const COLORS = ["#0077B6", "#FF8042", "#00C49F", "#FFBB28"];

//   return (
//     <div className="p-8 space-y-8">
//       <h1 className="text-3xl font-bold text-ocean-dark">⚙️ Admin Panel</h1>

//       {/* === Analytics Section === */}
//       <section className="bg-white shadow rounded-lg p-6">
//         <h2 className="text-xl font-bold mb-4">📊 System Analytics</h2>

//         <div className="grid md:grid-cols-2 gap-6">
//           {/* Reports Over Time */}
//           <div>
//             <h3 className="font-semibold mb-2">Reports Submitted Over Time</h3>
//             <ResponsiveContainer width="100%" height={250}>
//               <LineChart data={stats.reports}>
//                 <XAxis dataKey="date" />
//                 <YAxis />
//                 <Tooltip />
//                 <Line type="monotone" dataKey="count" stroke="#0077B6" />
//               </LineChart>
//             </ResponsiveContainer>
//           </div>

//           {/* Role Distribution */}
//           <div>
//             <h3 className="font-semibold mb-2">User Role Distribution</h3>
//             <ResponsiveContainer width="100%" height={250}>
//               <PieChart>
//                 <Pie
//                   data={stats.roles}
//                   dataKey="count"
//                   nameKey="role"
//                   outerRadius={90}
//                   label
//                 >
//                   {stats.roles.map((_, i) => (
//                     <Cell key={i} fill={COLORS[i % COLORS.length]} />
//                   ))}
//                 </Pie>
//                 <Legend />
//                 <Tooltip />
//               </PieChart>
//             </ResponsiveContainer>
//           </div>
//         </div>
//       </section>

//       {/* User Management */}
//       <section className="bg-white shadow rounded-lg p-6">
//         <h2 className="text-xl font-bold mb-4">User Management</h2>
//         <table className="w-full border-collapse">
//           <thead>
//             <tr className="bg-ocean-light text-white">
//               <th className="p-2">Name</th>
//               <th className="p-2">Email</th>
//               <th className="p-2">Role</th>
//               <th className="p-2">Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {users.map((u) => (
//               <tr key={u.id} className="border-b">
//                 <td className="p-2">{u.name}</td>
//                 <td className="p-2">{u.email}</td>
//                 <td className="p-2">{u.role}</td>
//                 <td className="p-2">
//                   <select
//                     value={u.role}
//                     className="border rounded p-1"
//                     onChange={(e) => updateRole(u.id, e.target.value)}
//                   >
//                     <option value="citizen">Citizen</option>
//                     <option value="official">Official</option>
//                     <option value="analyst">Analyst</option>
//                     <option value="admin">Admin</option>
//                   </select>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </section>

//       {/* Hazard Categories */}
//       <section className="bg-white shadow rounded-lg p-6">
//         <h2 className="text-xl font-bold mb-4">Hazard Categories</h2>
//         <ul className="space-y-2">
//           {hazards.map((h) => (
//             <li key={h.id} className="flex justify-between border-b py-2">
//               <span>{h.name}</span>
//               <span className="text-gray-600">({h.description})</span>
//             </li>
//           ))}
//         </ul>
//       </section>

//       {/* Threshold Config */}
//       <section className="bg-white shadow rounded-lg p-6">
//         <h2 className="text-xl font-bold mb-4">Alert Thresholds</h2>
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//           {Object.keys(thresholds).map((key) => (
//             <div key={key} className="flex items-center space-x-2">
//               <label className="capitalize w-20">{key}</label>
//               <input
//                 type="number"
//                 value={thresholds[key]}
//                 onChange={(e) =>
//                   setThresholds({ ...thresholds, [key]: Number(e.target.value) })
//                 }
//                 className="border rounded p-1 w-full"
//               />
//             </div>
//           ))}
//         </div>
//         <button
//           onClick={updateThresholds}
//           className="mt-4 bg-ocean-dark text-white px-4 py-2 rounded hover:bg-ocean-light"
//         >
//           Save Thresholds
//         </button>
//       </section>

//       {/* Moderation */}
//       <section className="bg-white shadow rounded-lg p-6">
//         <h2 className="text-xl font-bold mb-4">Moderate Reports</h2>
//         <p className="text-sm mb-4">Enter report ID to remove false/spam reports:</p>
//         <form
//           onSubmit={(e) => {
//             e.preventDefault();
//             const reportId = e.target.reportId.value;
//             deleteReport(reportId);
//           }}
//           className="flex space-x-2"
//         >
//           <input
//             name="reportId"
//             placeholder="Report ID"
//             className="border rounded p-2 flex-1"
//           />
//           <button
//             type="submit"
//             className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
//           >
//             Remove
//           </button>
//         </form>
//       </section>
//     </div>
//   );
// }


import React, { useState, useEffect } from "react";
import {
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from "recharts";

// Simulated Data Generators
const simulateUsers = () => [
  { id: 1, name: "Alice", email: "alice@example.com", role: "citizen" },
  { id: 2, name: "Bob", email: "bob@example.com", role: "official" },
  { id: 3, name: "Charlie", email: "charlie@example.com", role: "analyst" },
  { id: 4, name: "David", email: "david@example.com", role: "admin" },
];

const simulateHazards = () => [
  { id: 1, name: "Flooding", description: "Excess water in low-lying areas" },
  { id: 2, name: "Storm Surge", description: "Sea water surge due to storms" },
  { id: 3, name: "Oil Spill", description: "Hazardous substance in water" },
];

const simulateStats = () => ({
  reports: Array.from({ length: 7 }, (_, i) => ({
    date: `2025-09-${i + 24}`,
    count: Math.floor(Math.random() * 20) + 5,
  })),
  roles: [
    { role: "Citizen", count: 40 },
    { role: "Official", count: 25 },
    { role: "Analyst", count: 15 },
    { role: "Admin", count: 5 },
  ],
});

export default function AdminPanel() {
  const [users, setUsers] = useState([]);
  const [hazards, setHazards] = useState([]);
  const [thresholds, setThresholds] = useState({ flood: 50, storm: 30, spill: 10 });
  const [stats, setStats] = useState({ reports: [], roles: [] });

  // Simulate data fetching
  useEffect(() => {
    setUsers(simulateUsers());
    setHazards(simulateHazards());
    setStats(simulateStats());
  }, []);

  const updateRole = (id, role) => {
    setUsers(users.map((u) => (u.id === id ? { ...u, role } : u)));
  };

  const deleteReport = (reportId) => {
    alert(`Simulated removal of report ID: ${reportId}`);
  };

  const updateThresholds = () => {
    alert(`Simulated thresholds saved: ${JSON.stringify(thresholds)}`);
  };

  const COLORS = ["#0077B6", "#FF8042", "#00C49F", "#FFBB28"];

  return (
    <div className="p-4 md:p-8 space-y-8">
      <h1 className="text-2xl md:text-3xl font-bold text-ocean-dark">⚙️ Admin Panel (Simulated)</h1>

      {/* Analytics Section */}
      <section className="bg-white shadow rounded-lg p-4 md:p-6">
        <h2 className="text-lg md:text-xl font-bold mb-4">📊 System Analytics</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {/* Reports Over Time */}
          <div>
            <h3 className="font-semibold mb-2">Reports Submitted Over Time</h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={stats.reports}>
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="count" stroke="#0077B6" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Role Distribution */}
          <div>
            <h3 className="font-semibold mb-2">User Role Distribution</h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={stats.roles}
                  dataKey="count"
                  nameKey="role"
                  outerRadius={90}
                  label
                >
                  {stats.roles.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Legend />
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* User Management */}
      <section className="bg-white shadow rounded-lg p-4 md:p-6 overflow-x-auto">
        <h2 className="text-lg md:text-xl font-bold mb-4">User Management</h2>
        <table className="w-full border-collapse min-w-[500px]">
          <thead>
            <tr className="bg-ocean-light text-white">
              <th className="p-2 text-left">Name</th>
              <th className="p-2 text-left">Email</th>
              <th className="p-2 text-left">Role</th>
              <th className="p-2 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id} className="border-b">
                <td className="p-2">{u.name}</td>
                <td className="p-2">{u.email}</td>
                <td className="p-2">{u.role}</td>
                <td className="p-2">
                  <select
                    value={u.role}
                    className="border rounded p-1"
                    onChange={(e) => updateRole(u.id, e.target.value)}
                  >
                    <option value="citizen">Citizen</option>
                    <option value="official">Official</option>
                    <option value="analyst">Analyst</option>
                    <option value="admin">Admin</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* Hazard Categories */}
      <section className="bg-white shadow rounded-lg p-4 md:p-6">
        <h2 className="text-lg md:text-xl font-bold mb-4">Hazard Categories</h2>
        <ul className="space-y-2">
          {hazards.map((h) => (
            <li key={h.id} className="flex justify-between border-b py-2">
              <span>{h.name}</span>
              <span className="text-gray-600">({h.description})</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Threshold Config */}
      <section className="bg-white shadow rounded-lg p-4 md:p-6">
        <h2 className="text-lg md:text-xl font-bold mb-4">Alert Thresholds</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {Object.keys(thresholds).map((key) => (
            <div key={key} className="flex items-center space-x-2">
              <label className="capitalize w-20">{key}</label>
              <input
                type="number"
                value={thresholds[key]}
                onChange={(e) =>
                  setThresholds({ ...thresholds, [key]: Number(e.target.value) })
                }
                className="border rounded p-1 w-full"
              />
            </div>
          ))}
        </div>
        <button
          onClick={updateThresholds}
          className="mt-4 bg-ocean-dark text-white px-4 py-2 rounded hover:bg-ocean-light"
        >
          Save Thresholds
        </button>
      </section>

      {/* Moderation */}
      <section className="bg-white shadow rounded-lg p-4 md:p-6">
        <h2 className="text-lg md:text-xl font-bold mb-4">Moderate Reports</h2>
        <p className="text-sm mb-4">Enter report ID to remove false/spam reports:</p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const reportId = e.target.reportId.value;
            deleteReport(reportId);
          }}
          className="flex flex-col sm:flex-row gap-2"
        >
          <input
            name="reportId"
            placeholder="Report ID"
            className="border rounded p-2 flex-1"
          />
          <button
            type="submit"
            className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
          >
            Remove
          </button>
        </form>
      </section>
    </div>
  );
}
