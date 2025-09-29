// src/routes/social.js
import express from "express";
import { ingestSocial, getTrends } from "../controllers/socialController.js";
import { authMiddleware } from "../middleware/auth.js";

const router = express.Router();
router.post("/ingest", ingestSocial); // worker pushes here
router.get("/trends", authMiddleware(["OFFICIAL", "ANALYST", "ADMIN"]), getTrends);

export default router;
