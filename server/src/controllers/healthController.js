import prisma from '../config/prisma.js';

export async function getHealth(_req, res, next) {
  try {
    await prisma.$queryRaw`SELECT 1`;
    res.json({
      success: true,
      status: 'ok',
      service: 'webmorph-backend',
      database: 'connected (SQLite + Prisma)',
      timestamp: new Date().toISOString(),
      uptimeSeconds: Math.round(process.uptime()),
    });
  } catch (err) {
    next(err);
  }
}
