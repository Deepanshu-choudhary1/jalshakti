// src/pages/dashboard.jsx
import { useEffect, useState } from "react";
import api from "../utils/api";
import Charts from "../components/Charts";
import AlertsPanel from "../components/AlertsPanel";
import ExportButtons from "../components/ExportButtons";

export default function Dashboard() {
  const [stats, setStats] = useState({});

  useEffect(() => {
    api.get("/dashboard").then((res) => setStats(res.data));
  }, []);

  return (
    <div className="p-4 grid grid-cols-3 gap-4">
      <div className="col-span-2 bg-white p-4 rounded shadow">
        <h2 className="font-bold text-lg mb-2">Analytics</h2>
        <Charts stats={stats} />
      </div>
      <div className="bg-white p-4 rounded shadow space-y-4">
        <h2 className="font-bold text-lg">Alerts</h2>
        <AlertsPanel />
        <ExportButtons />
      </div>
    </div>
  );
}
