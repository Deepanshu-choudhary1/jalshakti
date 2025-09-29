// frontend/src/pages/community.js
import React, { useEffect } from "react";
import CommunityMap from "../components/CommunityMap";
import Badges from "../components/Badges.jsx";
import api from "../utils/api"; // Adjust path as needed
import mapboxgl from "mapbox-gl"; // Ensure mapbox-gl is installed

export default function Community() {
  const user = { reputation: 60, reportsCount: 15 }; // Mock

  useEffect(() => {
    // You need to get the map instance from CommunityMap
    // For example, via context or a ref
    const map = window.mapInstance; // <-- Replace with your actual map instance

    api.get("/social/trends").then((res) => {
      res.data.locations.forEach((loc) => {
        new mapboxgl.Marker({ color: "blue" })
          .setLngLat([loc.lng, loc.lat])
          .setPopup(
            new mapboxgl.Popup().setHTML(
              `<b>Social Buzz</b><br/>${loc.keyword}`
            )
          )
          .addTo(map);
      });
    });
  }, []);

  return (
    <div className="p-4 space-y-4">
      <h1 className="text-2xl font-bold text-blue-600">Community Reports</h1>
      <CommunityMap />
      <Badges user={user} />
    </div>
  );
}
