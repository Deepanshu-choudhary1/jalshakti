// src/routes/reports.js
import express from "express";
import { authMiddleware } from "../middleware/auth.js";
import { createReport, getReports } from "../controllers/reportController.js";
import { upload } from "../services/storageService.js";

const router = express.Router();

// Citizen creates report
router.post("/", authMiddleware(["CITIZEN"]), upload.single("media"), createReport);

// Fetch all reports (officials/analysts/admins)
router.get("/", authMiddleware(["OFFICIAL", "ANALYST", "ADMIN"]), getReports);

export default router;
