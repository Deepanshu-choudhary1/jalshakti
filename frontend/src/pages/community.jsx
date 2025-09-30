// // frontend/src/pages/community.js
// import React, { useEffect } from "react";
// import CommunityMap from "../components/CommunityMap";
// import Badges from "../components/Badges.jsx";
// import api from "../services/api.js"; // Adjust path as needed
// import mapboxgl from "mapbox-gl"; // Ensure mapbox-gl is installed

// export default function Community() {
//   const user = { reputation: 60, reportsCount: 15 }; // Mock

//   useEffect(() => {
//     // You need to get the map instance from CommunityMap
//     // For example, via context or a ref
//     const map = window.mapInstance; // <-- Replace with your actual map instance

//     api.get("/social/trends").then((res) => {
//       res.data.locations.forEach((loc) => {
//         new mapboxgl.Marker({ color: "blue" })
//           .setLngLat([loc.lng, loc.lat])
//           .setPopup(
//             new mapboxgl.Popup().setHTML(
//               `<b>Social Buzz</b><br/>${loc.keyword}`
//             )
//           )
//           .addTo(map);
//       });
//     });
//   }, []);

//   return (
//     <div className="p-4 space-y-4">
//       <h1 className="text-2xl font-bold text-blue-600">Community Reports</h1>
//       <CommunityMap />
//       <Badges user={user} />
//     </div>
//   );
// }

// frontend/src/pages/community.js
import React, { useEffect, useRef } from "react";
import mapboxgl from "mapbox-gl";
import Badges from "../components/Badges.jsx";

// Set your Mapbox access token (use a demo token or your own)
mapboxgl.accessToken = "pk.1234567890abcdefghijklmnopqrstuvwxyz";

export default function Community() {
  const user = { reputation: 60, reportsCount: 15 }; // Mock user
  const mapContainerRef = useRef(null);
  const mapRef = useRef(null);

  // Simulated social trend locations
  const simulatedLocations = [
    { lat: 13.0827, lng: 80.2707, keyword: "#Flooding" },
    { lat: 12.9716, lng: 77.5946, keyword: "#StormSurge" },
    { lat: 19.076, lng: 72.8777, keyword: "#HighTide" },
    { lat: 22.5726, lng: 88.3639, keyword: "#TsunamiAlert" },
  ];

  useEffect(() => {
    // Initialize Mapbox map
    mapRef.current = new mapboxgl.Map({
      container: mapContainerRef.current,
      style: "mapbox://styles/mapbox/streets-v12",
      center: [80, 20],
      zoom: 4,
    });

    // Add navigation controls
    mapRef.current.addControl(new mapboxgl.NavigationControl());

    // Add simulated markers
    simulatedLocations.forEach((loc) => {
      new mapboxgl.Marker({ color: "blue" })
        .setLngLat([loc.lng, loc.lat])
        .setPopup(new mapboxgl.Popup().setHTML(`<b>Social Buzz</b><br/>${loc.keyword}`))
        .addTo(mapRef.current);
    });

    // Cleanup on unmount
    return () => mapRef.current.remove();
  }, []);

  return (
    <div className="p-4 space-y-4">
      <h1 className="text-2xl md:text-3xl font-bold text-blue-600">Community Reports</h1>

      {/* Map */}
      <div
        ref={mapContainerRef}
        className="w-full h-96 md:h-[500px] rounded-lg shadow"
      />

      {/* Badges */}
      <Badges user={user} />
    </div>
  );
}
