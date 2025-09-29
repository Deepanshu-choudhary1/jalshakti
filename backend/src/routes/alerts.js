// src/routes/alerts.js
import express from "express";
import { authMiddleware } from "../middleware/auth.js";
import { triggerAlert, getAlerts } from "../controllers/alertController.js";

const router = express.Router();

// Officials/Admins can manually trigger
router.post("/", authMiddleware(["OFFICIAL", "ADMIN"]), triggerAlert);

// Fetch alerts (for citizens + officials)
router.get("/", authMiddleware(["CITIZEN", "OFFICIAL", "ANALYST", "ADMIN"]), getAlerts);

export default router;
