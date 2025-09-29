// src/components/ReportForm.jsx
import { useState } from "react";
import api from "../utils/api";
import { saveOffline } from "../utils/offlineDB";

export default function ReportForm() {
  const [form, setForm] = useState({ hazardType: "", description: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { ...form, createdAt: new Date().toISOString() };

    if (!navigator.onLine) {
      await saveOffline(payload);
      alert("Report saved offline. Will sync when online.");
    } else {
      await api.post("/report", payload);
      alert("Report submitted!");
    }
  };

  const voiceInput = () => {
    const recognition = new window.webkitSpeechRecognition();
    recognition.lang = "en-US";
    recognition.onresult = (e) => {
      setForm({ ...form, description: e.results[0][0].transcript });
    };
    recognition.start();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded shadow">
      <input
        className="w-full p-2 border rounded"
        placeholder="Hazard Type"
        onChange={(e) => setForm({ ...form, hazardType: e.target.value })}
      />
      <textarea
        className="w-full p-2 border rounded"
        placeholder="Description"
        value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
      />
      <button type="button" onClick={voiceInput} className="bg-gray-200 px-3 py-2 rounded">
        🎙️ Speak
      </button>
      <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded">
        Submit
      </button>
    </form>
  );
}
