import { useState } from "react";
import { openDB } from "idb";
import { useEffect } from "react";
import api from "../services/api";

const DB_NAME = "hazardReportsDB";
const STORE = "reports";

async function initDB() {
  return openDB(DB_NAME, 1, {
    upgrade(db) {
      if (!db.objectStoreNames.contains(STORE)) {
        db.createObjectStore(STORE, { keyPath: "id", autoIncrement: true });
      }
    },
  });
}

export function useOfflineReports() {
  useEffect(() => {
    const syncReports = async () => {
      if (navigator.onLine) {
        const db = await initDB();
        const allReports = await db.getAll(STORE);
        for (const report of allReports) {
          try {
            await api.post("/report", report);
            await db.delete(STORE, report.id);
          } catch (e) {
            console.error("Failed syncing report", e);
          }
        }
      }
    };

    window.addEventListener("online", syncReports);
    syncReports();

    return () => window.removeEventListener("online", syncReports);
  }, []);

  const saveOffline = async (report) => {
    const db = await initDB();
    await db.add(STORE, report);
  };

  return { saveOffline };
}
