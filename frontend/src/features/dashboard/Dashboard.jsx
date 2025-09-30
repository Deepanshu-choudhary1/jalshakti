// import React from "react";
// import { useEffect, useState } from "react";
// import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
// import MarkerClusterGroup from "react-leaflet-markercluster";
// import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
// import api from "../../services/api";
// import useWebSocket from "../../hooks/useWebSocket";
// import MapFilters from "./MapFilters";
// import HeatmapLayer from "./HeatmapLayer";
// import { hazardIcons } from "../../utils/mapIcons";

// export default function Dashboard() {
//   const [reports, setReports] = useState([]);
//   const [filteredReports, setFilteredReports] = useState([]);
//   const [filters, setFilters] = useState({ hazardType: "all", verified: "all", timeRange: "7d" });
//   const newReport = useWebSocket("new_report"); // listen for live hazard reports

//   useEffect(() => {
//     api.get("/report").then((res) => setReports(res.data));
//   }, []);

//   useEffect(() => {
//     if (newReport) {
//       setReports((prev) => [...prev, newReport]);
//     }
//   }, [newReport]);

//   useEffect(() => {
//     let filtered = [...reports];

//     if (filters.hazardType !== "all") {
//       filtered = filtered.filter((r) => r.hazardType === filters.hazardType);
//     }

//     if (filters.verified !== "all") {
//       const verifiedFlag = filters.verified === "true";
//       filtered = filtered.filter((r) => r.verified === verifiedFlag);
//     }

//     if (filters.timeRange !== "all") {
//       const now = new Date();
//       const cutoff = {
//         "24h": new Date(now - 24 * 60 * 60 * 1000),
//         "7d": new Date(now - 7 * 24 * 60 * 60 * 1000),
//         "30d": new Date(now - 30 * 24 * 60 * 60 * 1000),
//       }[filters.timeRange];

//       if (cutoff) {
//         filtered = filtered.filter((r) => new Date(r.timestamp) >= cutoff);
//       }
//     }

//     setFilteredReports(filtered);
//   }, [reports, filters]);

//   // Prepare analytics data for BarChart
//   const hazardTypeCounts = Object.values(
//     filteredReports.reduce((acc, r) => {
//       acc[r.hazardType] = acc[r.hazardType] || { hazardType: r.hazardType, count: 0 };
//       acc[r.hazardType].count += 1;
//       return acc;
//     }, {})
//   );

//   return (
//     <div className="flex flex-col md:flex-row gap-6">
//       {/* Filters */}
//       <div className="md:w-1/4">
//         <MapFilters onFilterChange={setFilters} />
//       </div>

//       {/* Map and Analytics */}
//       <div className="flex-1 grid grid-cols-1 gap-6">
//         {/* Map */}
//         <div className="bg-white rounded-xl shadow p-4">
//           <h2 className="text-lg font-bold mb-2">Reports Map</h2>
//           <MapContainer center={[20, 80]} zoom={4} className="h-96 rounded shadow">
//             <TileLayer
//               attribution="&copy; OpenStreetMap contributors"
//               url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//             />

//             <MarkerClusterGroup>
//               {filteredReports.map((r) => (
//                 <Marker
//                   key={r.id}
//                   position={r.location}
//                   icon={hazardIcons[r.hazardType] || hazardIcons.default}
//                 >
//                   <Popup>
//                     <div className="w-60">
//                       <h3 className="font-bold">{r.hazardType}</h3>
//                       <p className="text-sm">{r.description}</p>
//                       <p className="text-xs text-gray-500">
//                         {new Date(r.timestamp).toLocaleString()}
//                       </p>
//                       {r.media?.length > 0 && (
//                         <div className="mt-2 space-y-2">
//                           {r.media.map((m, i) =>
//                             m.type.startsWith("image") ? (
//                               <img
//                                 key={i}
//                                 src={m.url}
//                                 alt="hazard"
//                                 className="w-full rounded shadow"
//                               />
//                             ) : (
//                               <video
//                                 key={i}
//                                 src={m.url}
//                                 controls
//                                 className="w-full rounded shadow"
//                               />
//                             )
//                           )}
//                         </div>
//                       )}
//                     </div>
//                   </Popup>
//                 </Marker>
//               ))}
//             </MarkerClusterGroup>

//             {/* Optional Heatmap */}
//             <HeatmapLayer points={filteredReports.map((r) => [...r.location, 0.6])} />
//           </MapContainer>
//         </div>

//         {/* Analytics */}
//         <div className="bg-white rounded-xl shadow p-4">
//           <h2 className="text-lg font-bold mb-2">Hazard Types</h2>
//           <ResponsiveContainer width="100%" height={300}>
//             <BarChart data={hazardTypeCounts}>
//               <XAxis dataKey="hazardType" />
//               <YAxis />
//               <Tooltip />
//               <Bar dataKey="count" fill="#0077B6" />
//             </BarChart>
//           </ResponsiveContainer>
//         </div>
//       </div>
//     </div>
//   );
// }

import React from "react";
import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import MarkerClusterGroup from "react-leaflet-markercluster";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import MapFilters from "./MapFilters";
import HeatmapLayer from "./HeatmapLayer";
import { hazardIcons } from "../../utils/mapIcons";

// Mock initial reports
const initialReports = [
  {
    id: 1,
    hazardType: "Flooding",
    description: "Water level rising near coast.",
    location: [13.0827, 80.2707],
    timestamp: new Date().toISOString(),
    media: [],
    verified: true,
  },
  {
    id: 2,
    hazardType: "Storm Surge",
    description: "Strong winds reported.",
    location: [19.076, 72.8777],
    timestamp: new Date().toISOString(),
    media: [],
    verified: false,
  },
];

const hazardTypes = ["Flooding", "Storm Surge", "High Tide", "Tsunami"];

export default function Dashboard() {
  const [reports, setReports] = useState(initialReports);
  const [filteredReports, setFilteredReports] = useState(initialReports);
  const [filters, setFilters] = useState({
    hazardType: "all",
    verified: "all",
    timeRange: "7d",
  });

  // Simulate new hazard reports every 10 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      const randomLocation = [
        10 + Math.random() * 15,
        70 + Math.random() * 15,
      ];
      const newReport = {
        id: reports.length + 1,
        hazardType: hazardTypes[Math.floor(Math.random() * hazardTypes.length)],
        description: "Simulated hazard report",
        location: randomLocation,
        timestamp: new Date().toISOString(),
        media: [],
        verified: Math.random() > 0.5,
      };
      setReports((prev) => [...prev, newReport]);
    }, 10000);
    return () => clearInterval(interval);
  }, [reports]);

  // Apply filters
  useEffect(() => {
    let filtered = [...reports];

    if (filters.hazardType !== "all") {
      filtered = filtered.filter((r) => r.hazardType === filters.hazardType);
    }

    if (filters.verified !== "all") {
      const verifiedFlag = filters.verified === "true";
      filtered = filtered.filter((r) => r.verified === verifiedFlag);
    }

    if (filters.timeRange !== "all") {
      const now = new Date();
      const cutoff = {
        "24h": new Date(now - 24 * 60 * 60 * 1000),
        "7d": new Date(now - 7 * 24 * 60 * 60 * 1000),
        "30d": new Date(now - 30 * 24 * 60 * 60 * 1000),
      }[filters.timeRange];
      filtered = filtered.filter((r) => new Date(r.timestamp) >= cutoff);
    }

    setFilteredReports(filtered);
  }, [reports, filters]);

  // Prepare analytics data for BarChart
  const hazardTypeCounts = Object.values(
    filteredReports.reduce((acc, r) => {
      acc[r.hazardType] =
        acc[r.hazardType] || { hazardType: r.hazardType, count: 0 };
      acc[r.hazardType].count += 1;
      return acc;
    }, {})
  );

  return (
    <div className="flex flex-col md:flex-row gap-6 p-4">
      {/* Filters */}
      <div className="md:w-1/4">
        <MapFilters onFilterChange={setFilters} />
      </div>

      {/* Map and Analytics */}
      <div className="flex-1 grid grid-cols-1 gap-6">
        {/* Map */}
        <div className="bg-white rounded-xl shadow p-4">
          <h2 className="text-lg font-bold mb-2">Reports Map</h2>
          <MapContainer
            center={[20, 80]}
            zoom={4}
            className="h-80 sm:h-96 md:h-[500px] rounded shadow"
          >
            <TileLayer
              attribution="&copy; OpenStreetMap contributors"
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <MarkerClusterGroup>
              {filteredReports.map((r) => (
                <Marker
                  key={r.id}
                  position={r.location}
                  icon={hazardIcons[r.hazardType] || hazardIcons.default}
                >
                  <Popup>
                    <div className="w-60">
                      <h3 className="font-bold">{r.hazardType}</h3>
                      <p className="text-sm">{r.description}</p>
                      <p className="text-xs text-gray-500">
                        {new Date(r.timestamp).toLocaleString()}
                      </p>
                    </div>
                  </Popup>
                </Marker>
              ))}
            </MarkerClusterGroup>

            {/* Heatmap simulation */}
            <HeatmapLayer
              points={filteredReports.map((r) => [...r.location, 0.6])}
            />
          </MapContainer>
        </div>

        {/* Analytics */}
        <div className="bg-white rounded-xl shadow p-4">
          <h2 className="text-lg font-bold mb-2">Hazard Types</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={hazardTypeCounts}>
              <XAxis dataKey="hazardType" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#0077B6" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
