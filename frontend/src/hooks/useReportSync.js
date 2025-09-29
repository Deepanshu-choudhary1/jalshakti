// src/hooks/useReportSync.js
import { useEffect } from "react";
import api from "../utils/api";
import { getPending, removeReport } from "../utils/offlineDB";

export default function useReportSync() {
  useEffect(() => {
    const syncReports = async () => {
      if (navigator.onLine) {
        const pending = await getPending();
        for (const r of pending) {
          try {
            await api.post("/report", r);
            await removeReport(r.id);
          } catch {
            console.log("Failed to sync report", r);
          }
        }
      }
    };
    window.addEventListener("online", syncReports);
    syncReports();
    return () => window.removeEventListener("online", syncReports);
  }, []);
}
