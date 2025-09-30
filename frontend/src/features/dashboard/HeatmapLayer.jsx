// import React from "react";
// import { useMap } from "react-leaflet";
// import L from "leaflet";
// import "leaflet.heat";

// export default function HeatmapLayer({ points }) {
//   const map = useMap();

//   if (points?.length) {
//     const heat = L.heatLayer(points, { radius: 25, blur: 15, maxZoom: 10 });
//     heat.addTo(map);

//     return () => {
//       map.removeLayer(heat);
//     };
//   }
//   return null;
// }

import { useEffect } from "react";
import { useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet.heat";

export default function HeatmapLayer({ points }) {
  const map = useMap();

  useEffect(() => {
    if (!points?.length) return;

    // Create heat layer
    const heat = L.heatLayer(points, { radius: 25, blur: 15, maxZoom: 10 }).addTo(map);

    // Simulate dynamic updates: randomly adjust intensity every 5 seconds
    const interval = setInterval(() => {
      const updatedPoints = points.map(([lat, lng, intensity]) => [
        lat + (Math.random() - 0.5) * 0.02, // small random lat variation
        lng + (Math.random() - 0.5) * 0.02, // small random lng variation
        Math.max(0.1, Math.min(1, intensity + (Math.random() - 0.5) * 0.2)), // random intensity
      ]);
      heat.setLatLngs(updatedPoints);
    }, 5000);

    return () => {
      clearInterval(interval);
      map.removeLayer(heat);
    };
  }, [map, points]);

  return null;
}
