import React from "react";
import { useState } from "react";

export default function MapFilters({ onFilterChange }) {
  const [filters, setFilters] = useState({
    hazardType: "all",
    verified: "all",
    timeRange: "7d",
  });

  const updateFilter = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  return (
    <div className="bg-white shadow rounded-lg p-4 space-y-4 w-full md:w-80">
      <h2 className="font-bold text-lg text-ocean-dark">🗂️ Filters</h2>

      {/* Hazard Type */}
      <div>
        <label className="block text-sm font-semibold">Hazard Type</label>
        <select
          value={filters.hazardType}
          onChange={(e) => updateFilter("hazardType", e.target.value)}
          className="w-full border rounded p-2"
        >
          <option value="all">All</option>
          <option value="flood">Flood</option>
          <option value="storm">Storm</option>
          <option value="spill">Oil Spill</option>
        </select>
      </div>

      {/* Verification */}
      <div>
        <label className="block text-sm font-semibold">Verification Status</label>
        <select
          value={filters.verified}
          onChange={(e) => updateFilter("verified", e.target.value)}
          className="w-full border rounded p-2"
        >
          <option value="all">All</option>
          <option value="true">Verified</option>
          <option value="false">Unverified</option>
        </select>
      </div>

      {/* Time Range */}
      <div>
        <label className="block text-sm font-semibold">Time Range</label>
        <select
          value={filters.timeRange}
          onChange={(e) => updateFilter("timeRange", e.target.value)}
          className="w-full border rounded p-2"
        >
          <option value="24h">Last 24 Hours</option>
          <option value="7d">Last 7 Days</option>
          <option value="30d">Last 30 Days</option>
          <option value="all">All Time</option>
        </select>
      </div>
    </div>
  );
}
