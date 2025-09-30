import React from "react";
import { useState } from "react";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import api from "../../services/api";
import { useOfflineReports } from "../../hooks/useOfflineReports";
import { useTranslation } from "react-i18next";

function LocationPicker({ setLocation }) {
  useMapEvents({
    click(e) {
      setLocation(e.latlng);
    },
  });
  return null;
}

export default function ReportForm() {
  const [hazardType, setHazardType] = useState("Flood");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState(null);
  const { saveOffline } = useOfflineReports();
  const { t } = useTranslation();

  const submitReport = async () => {
    const report = { hazardType, description, location };
    alert("Report submitted successfully!");

  //   try {
  //     if (navigator.onLine) {
  //       await api.post("/report", report);
  //       alert("Report submitted successfully!");
  //     } else {
  //       await saveOffline(report);
  //       alert("No internet. Report saved locally and will sync later.");
  //     }
  //   } catch (err) {
  //     console.error(err);
  //     alert("Error submitting report");
  //   }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white shadow-lg rounded-xl p-6">
      <h2 className="text-xl font-bold mb-4">{t("Submit Hazard Report")}</h2>
<label className="block mb-2">{t("Hazard Type")}</label>
      <select
        value={hazardType}
        onChange={(e) => setHazardType(e.target.value)}
        className="w-full border p-2 mb-4 rounded"
      >
        <option>Flood</option>
        <option>Tsunami</option>
        <option>Oil Spill</option>
        <option>Storm Surge</option>
      </select>

      <label className="block mb-2">Description</label>
      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="w-full border p-2 mb-4 rounded"
      />

      <label className="block mb-2">Select Location</label>
      <MapContainer center={[20, 80]} zoom={4} className="h-64 mb-4 rounded">
        <TileLayer
          attribution="&copy; OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <LocationPicker setLocation={setLocation} />
        {location && <Marker position={location}></Marker>}
      </MapContainer>

      <button
        onClick={submitReport}
        className="bg-ocean-dark text-white px-4 py-2 rounded hover:bg-ocean"
      >
        Submit
      </button>
    </div>
  );
}
