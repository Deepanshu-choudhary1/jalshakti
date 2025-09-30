import React from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

export default function MapWrapper() {
  const position = [20.5937, 78.9629]; // India center

  return (
    <MapContainer center={position} zoom={5} className="h-[400px] w-full rounded">
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      <Marker position={position}>
        <Popup>Sample Report Location</Popup>
      </Marker>
    </MapContainer>
  );
}
