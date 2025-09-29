// src/controllers/alertController.js
import { PrismaClient } from "@prisma/client";
import { sendNotification } from "../services/notificationService.js";
const prisma = new PrismaClient();

export const triggerAlert = async (req, res) => {
  try {
    const { type, severity, issuedTo } = req.body;

    const alert = await prisma.alert.create({
      data: { type, severity, issuedTo },
    });

    // Broadcast via WebSockets
    req.app.get("io").emit("alert:new", alert);

    // Push/email/SMS notification
    await sendNotification(alert);

    res.json(alert);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getAlerts = async (req, res) => {
  try {
    const alerts = await prisma.alert.findMany({ orderBy: { createdAt: "desc" }, take: 20 });
    res.json(alerts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
