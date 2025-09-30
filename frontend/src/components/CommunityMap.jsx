// src/components/CommunityMap.jsx
import React from "react";
import { useEffect, useState } from "react";
import mapboxgl from "mapbox-gl";
import api from "../utils/api";

mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN;

export default function CommunityMap() {
  const [reports, setReports] = useState([]);

  useEffect(() => {
    api.get("/reports?public=true").then((res) => setReports(res.data));
  }, []);

  useEffect(() => {
    if (!reports.length) return;

    const map = new mapboxgl.Map({
      container: "map",
      style: "mapbox://styles/mapbox/light-v10",
      center: [78.48, 17.42],
      zoom: 5,
    });

    reports.forEach((r) => {
      new mapboxgl.Marker({ color: "red" })
        .setLngLat([r.location.coordinates[0], r.location.coordinates[1]])
        .setPopup(new mapboxgl.Popup().setHTML(`<b>${r.hazardType}</b><br/>${r.description}`))
        .addTo(map);
    });

    return () => map.remove();
  }, [reports]);

  return <div id="map" className="w-full h-[400px] rounded shadow" />;
}
