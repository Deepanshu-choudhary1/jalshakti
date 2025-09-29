// src/routes/dashboard.js
import express from "express";
import { authMiddleware } from "../middleware/auth.js";
import { getDashboardStats } from "../controllers/dashboardController.js";

const router = express.Router();
router.get("/", authMiddleware(["OFFICIAL", "ANALYST", "ADMIN"]), getDashboardStats);

export default router;
