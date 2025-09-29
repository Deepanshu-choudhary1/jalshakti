// backend/src/services/ai.js
import crypto from "crypto";
import { Report } from "../models/Report.js";

/** Duplicate detection via perceptual hashing */
export function hashImage(buffer) {
  return crypto.createHash("md5").update(buffer).digest("hex");
}

/** Check if image already exists */
export async function isDuplicate(hash) {
  const existing = await Report.findOne({ where: { mediaHash: hash } });
  return !!existing;
}

/** Simple hazard prediction model (stub for ML integration) */
export function predictHazardRisk(reports, socialMentions, forecast) {
  // Example rule-based scoring
  let score = reports.length * 0.4 + socialMentions * 0.3 + forecast.severity * 0.3;
  if (score > 7) return "HIGH";
  if (score > 4) return "MEDIUM";
  return "LOW";
}
