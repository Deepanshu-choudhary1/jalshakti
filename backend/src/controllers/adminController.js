// src/controllers/adminController.js
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export const getUsers = async (req, res) => {
  try {
    const users = await prisma.user.findMany({
      select: { id: true, name: true, email: true, role: true, reputation: true },
    });
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const updateUserRole = async (req, res) => {
  try {
    const { id } = req.params;
    const { role } = req.body;

    const user = await prisma.user.update({
      where: { id: Number(id) },
      data: { role },
    });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const moderateReport = async (req, res) => {
  try {
    const { reportId, action } = req.body; // action = "REMOVE" | "FLAG"

    let report;
    if (action === "REMOVE") {
      report = await prisma.report.delete({ where: { id: Number(reportId) } });
    } else if (action === "FLAG") {
      report = await prisma.report.update({
        where: { id: Number(reportId) },
        data: { status: "FLAGGED" },
      });
    }

    res.json({ success: true, report });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
