// src/components/AlertsPanel.jsx
import React from "react";
import { useEffect, useState } from "react";
import { io } from "socket.io-client";

export default function AlertsPanel() {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    const socket = io(import.meta.env.VITE_API_URL);
    socket.on("alert", (alert) => setAlerts((prev) => [alert, ...prev]));
    return () => socket.disconnect();
  }, []);

  return (
    <ul className="space-y-2">
      {alerts.map((a, i) => (
        <li key={i} className="p-2 bg-red-100 rounded">
          <strong>{a.severity}</strong>: {a.message}
        </li>
      ))}
    </ul>
  );
}
