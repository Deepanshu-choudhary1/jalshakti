// src/controllers/dashboardController.js
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export const getDashboardStats = async (req, res) => {
  try {
    const [reportsCount, reportsByType, sentimentDist, recentReports] =
      await Promise.all([
        prisma.report.count(),
        prisma.report.groupBy({
          by: ["hazardType"],
          _count: { hazardType: true },
        }),
        prisma.socialPost.groupBy({
          by: ["sentiment"],
          _count: { sentiment: true },
        }),
        prisma.report.findMany({
          orderBy: { createdAt: "desc" },
          take: 10,
          include: { reporter: true },
        }),
      ]);

    // Query hotspots separately
    const hotspots = await prisma.$queryRaw`
      SELECT ST_X(location::geometry) as lng, ST_Y(location::geometry) as lat, COUNT(*) as count
      FROM "Report"
      GROUP BY ST_SnapToGrid(location::geometry, 0.1)
      ORDER BY count DESC
      LIMIT 20;
    `;

    res.json({
      totalReports: reportsCount,
      reportsByType,
      sentimentDist,
      recentReports,
      hotspots,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
