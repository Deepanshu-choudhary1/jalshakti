// src/components/ExportButtons.jsx
import React from "react";
import api from "../utils/api";

export default function ExportButtons() {
  const handleExport = async (type) => {
    const res = await api.get(`/reports?format=${type}`, { responseType: "blob" });
    const url = window.URL.createObjectURL(new Blob([res.data]));
    const a = document.createElement("a");
    a.href = url;
    a.download = `reports.${type}`;
    a.click();
  };

  return (
    <div className="space-y-2">
      <button onClick={() => handleExport("csv")} className="w-full bg-blue-500 text-white py-1 rounded">Export CSV</button>
      <button onClick={() => handleExport("json")} className="w-full bg-green-500 text-white py-1 rounded">Export JSON</button>
      <button onClick={() => handleExport("pdf")} className="w-full bg-red-500 text-white py-1 rounded">Export PDF</button>
    </div>
  );
}
