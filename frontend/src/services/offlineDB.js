// src/utils/offlineDB.js
import React from "react";
import { openDB } from "idb";

const DB_NAME = "hazardReports";
const STORE = "pending";

export async function getDB() {
  return openDB(DB_NAME, 1, {
    upgrade(db) {
      if (!db.objectStoreNames.contains(STORE)) {
        db.createObjectStore(STORE, { keyPath: "id", autoIncrement: true });
      }
    },
  });
}

export async function saveOffline(report) {
  const db = await getDB();
  await db.add(STORE, report);
}

export async function getPending() {
  const db = await getDB();
  return db.getAll(STORE);
}

export async function removeReport(id) {
  const db = await getDB();
  await db.delete(STORE, id);
}
