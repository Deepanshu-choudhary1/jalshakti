import React from "react";
import { useEffect, useState } from "react";
import useWebSocket from "../../hooks/useWebSocket";

export default function Alerts() {
  const [alerts, setAlerts] = useState([]);
  const newAlert = useWebSocket("alert");

  useEffect(() => {
    if (newAlert) {
      setAlerts((prev) => [newAlert, ...prev]);
    }
  }, [newAlert]);

  return (
    <div className="max-w-2xl mx-auto bg-white shadow rounded-xl p-6">
      <h2 className="text-xl font-bold mb-4">Active Alerts</h2>
      <ul className="space-y-3">
        {alerts.map((a, i) => (
          <li
            key={i}
            className={`p-3 rounded shadow ${
              a.level === "high"
                ? "bg-red-100 border-l-4 border-red-500"
                : a.level === "medium"
                ? "bg-yellow-100 border-l-4 border-yellow-500"
                : "bg-green-100 border-l-4 border-green-500"
            }`}
          >
            <p className="font-semibold">{a.title}</p>
            <p className="text-sm">{a.message}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
