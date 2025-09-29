// src/controllers/socialController.js
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export const ingestSocial = async (req, res) => {
  try {
    const { platform, content, sentiment, timestamp, location } = req.body;
    const post = await prisma.socialPost.create({
      data: {
        platform,
        content,
        sentiment,
        timestamp: new Date(timestamp),
        location: location
          ? { set: { type: "Point", coordinates: [location.lng, location.lat] } }
          : undefined,
      },
    });
    req.app.get("io").emit("social:new", post);
    res.json({ success: true, id: post.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getTrends = async (req, res) => {
  try {
    const trends = await prisma.socialPost.groupBy({
      by: ["sentiment"],
      _count: { sentiment: true },
    });
    res.json(trends);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
