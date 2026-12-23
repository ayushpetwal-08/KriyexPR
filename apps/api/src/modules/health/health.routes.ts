import { Router } from "express";
import { prisma } from "../../config/database.js";

const router = Router();

router.get("/", async (_req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;

    res.status(200).json({
      success: true,
      message: "KriyexPR API is running",
      database: "Connected",
      timestamp: new Date().toISOString()
    });

  } catch {
    res.status(503).json({
      success: false,
      message: "Database connection failed",
      database: "Disconnected"
    });
  }
});

export default router;