// client/src/components/MapView.jsx
import React from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

function MapView() {
  const reports = [
    { id: 1, lat: 19.07, lng: 72.87, hazard: "Oil Spill" },
    { id: 2, lat: 13.08, lng: 80.27, hazard: "Flood" },
  ];

  return (
    <MapContainer
      center={[20, 78]}
      zoom={5}
      className="h-full w-full rounded-lg"
    >
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      {reports.map((r) => (
        <Marker key={r.id} position={[r.lat, r.lng]}>
          <Popup>
            <b>{r.hazard}</b>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}

export default MapView;
