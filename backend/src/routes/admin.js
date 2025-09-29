// src/routes/admin.js
import express from "express";
import { authMiddleware } from "../middleware/auth.js";
import {
  getUsers,
  updateUserRole,
  moderateReport,
} from "../controllers/adminController.js";

const router = express.Router();

// Admin only
router.get("/users", authMiddleware(["ADMIN"]), getUsers);
router.post("/users/:id/role", authMiddleware(["ADMIN"]), updateUserRole);
router.post("/moderate", authMiddleware(["ADMIN"]), moderateReport);

export default router;
