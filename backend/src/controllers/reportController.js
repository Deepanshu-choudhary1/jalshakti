// src/controllers/reportController.js
import { PrismaClient } from "@prisma/client";
import { uploadMedia } from "../services/storageService.js";
const prisma = new PrismaClient();

export const createReport = async (req, res) => {
  try {
    const { hazardType, description, lat, lng } = req.body;

    let mediaUrl = null;
    if (req.file) {
      mediaUrl = await uploadMedia(req.file);
    }

    const report = await prisma.report.create({
      data: {
        hazardType,
        description,
        mediaUrl,
        location: {
          // PostGIS geometry point
          set: { type: "Point", coordinates: [parseFloat(lng), parseFloat(lat)] },
        },
        reporterId: req.user.userId,
      },
    });

    // Emit real-time update via Socket.IO
    req.app.get("io").emit("report:new", report);

    res.json(report);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getReports = async (req, res) => {
  try {
    const { hazardType, verified, from, to } = req.query;
    const where = {};

    if (hazardType) where.hazardType = hazardType;
    if (verified) where.status = verified.toUpperCase();
    if (from && to) {
      where.createdAt = { gte: new Date(from), lte: new Date(to) };
    }

    const reports = await prisma.report.findMany({ where, include: { reporter: true } });
    res.json(reports);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
