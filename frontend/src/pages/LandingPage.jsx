import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet"; // Import Leaflet for marker icon fix
import "leaflet/dist/leaflet.css";

// Fix Leaflet default marker icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

// Mock data for reports
const mockReports = [
  {
    id: 1,
    location: [20.5937, 78.9629], // India (center)
    hazardType: "Flood",
    description: "Heavy flooding reported in coastal region.",
  },
  {
    id: 2,
    location: [13.0827, 80.2707], // Chennai
    hazardType: "Oil Spill",
    description: "Oil spill detected near Chennai port.",
  },
  {
    id: 3,
    location: [8.5241, 76.9366], // Thiruvananthapuram
    hazardType: "Storm",
    description: "Tropical storm approaching southern coast.",
  },
];

export default function LandingPages() {
  const [reports, setReports] = useState([]);

  // Use mock data instead of API call
  useEffect(() => {
    setReports(mockReports);
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-ocean-dark to-ocean p-12 text-white text-center">
        <h1 className="text-4xl font-bold mb-4">🌊 Tarangini</h1>
        <p className="text-lg mb-6">
          Empowering communities to report, track, and respond to ocean-related hazards in real time.
        </p>
        <Link
          to="/report"
          className="bg-white text-ocean-dark font-bold px-6 py-3 rounded-lg shadow hover:bg-gray-200"
        >
          Get Started — Report Hazard
        </Link>
      </section>

      {/* Live Map Section */}
      <section className="p-10 bg-gray-50">
        <h2 className="text-2xl font-bold text-center mb-6">Community Hazard Map</h2>
        <MapContainer center={[20, 80]} zoom={4} className="h-96 rounded shadow">
          <TileLayer
            attribution="&copy; OpenStreetMap contributors"
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {reports.map((r) => (
            <Marker key={r.id} position={r.location}>
              <Popup>
                <strong>{r.hazardType}</strong>
                <p>{r.description}</p>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </section>

      {/* Gamification Section */}
      <section className="p-10 bg-gray-50 text-center">
        <h2 className="text-2xl font-bold mb-6">🏅 Community Contributions</h2>
        <p className="max-w-2xl mx-auto mb-8">
          Our community reporters are the backbone of this platform. Earn badges and climb
          the leaderboard by submitting accurate and verified hazard reports!
        </p>
        <div className="grid md:grid-cols-3 gap-6 mb-10">
          <div className="p-6 bg-white rounded-lg shadow">
            <h3 className="text-xl font-semibold mb-2">📍 First Responder</h3>
            <p className="text-sm">Awarded when you submit your first hazard report.</p>
          </div>
          <div className="p-6 bg-white rounded-lg shadow">
            <h3 className="text-xl font-semibold mb-2">✅ Trusted Reporter</h3>
            <p className="text-sm">Given to reporters with 10+ verified reports.</p>
          </div>
          <div className="p-6 bg-white rounded-lg shadow">
            <h3 className="text-xl font-semibold mb-2">🌟 Community Hero</h3>
            <p className="text-sm">Top 1% reporters in the leaderboard earn this badge.</p>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-6 max-w-3xl mx-auto">
          <h3 className="text-xl font-bold mb-4">Leaderboard</h3>
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-ocean-light text-white">
                <th className="p-2">Rank</th>
                <th className="p-2">Reporter</th>
                <th className="p-2">Verified Reports</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b">
                <td className="p-2">1</td>
                <td className="p-2">Arjun Patel</td>
                <td className="p-2">56</td>
              </tr>
              <tr className="border-b">
                <td className="p-2">2</td>
                <td className="p-2">Meera Sharma</td>
                <td className="p-2">49</td>
              </tr>
              <tr>
                <td className="p-2">3</td>
                <td className="p-2">Ravi Kumar</td>
                <td className="p-2">41</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Education Section */}
      <section className="p-10 bg-white text-center">
        <h2 className="text-2xl font-bold mb-4">Stay Prepared</h2>
        <p className="max-w-3xl mx-auto mb-6">
          Learn how to protect yourself and your community during ocean hazards like floods,
          oil spills, and tsunamis. Together, we can build a safer coastline.
        </p>
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <div className="p-6 border rounded shadow">
            <h3 className="font-bold mb-2">🌪️ Storm Preparedness</h3>
            <p className="text-sm">Stay indoors, stock essentials, and follow alerts from authorities.</p>
          </div>
          <div className="p-6 border rounded shadow">
            <h3 className="font-bold mb-2">🌊 Flood Safety</h3>
            <p className="text-sm">Move to higher ground, avoid floodwaters, and listen to official updates.</p>
          </div>
          <div className="p-6 border rounded shadow">
            <h3 className="font-bold mb-2">🛢️ Oil Spill Response</h3>
            <p className="text-sm">Report spills immediately and avoid contaminated areas.</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-ocean-dark text-white text-center p-12">
        <h2 className="text-3xl font-bold mb-4">Be Part of the Solution</h2>
        <p className="mb-6">Join the community and help authorities respond faster to hazards.</p>
        <Link
          to="/register"
          className="bg-white text-ocean-dark px-6 py-3 rounded-lg font-bold hover:bg-gray-200"
        >
          Sign Up Now
        </Link>
      </section>

      {/* Footer */}
      <footer className="bg-ocean-dark text-white p-6 text-center">
        <p>© 2025 Integrated Ocean Hazard Platform | Community-Driven Safety</p>
      </footer>
    </div>
  );
}