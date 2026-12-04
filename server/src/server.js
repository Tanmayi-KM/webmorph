import app from './app.js';
import { env } from './config/env.js';
import prisma from './config/prisma.js';

async function startServer() {
  try {
    await prisma.$connect();
    const server = app.listen(env.port, '127.0.0.1', () => {
      console.log(`[WebMorph Backend] Express server listening on http://127.0.0.1:${env.port}`);
      console.log(`[WebMorph Backend] SQLite + Prisma connected.`);
    });

    const shutdown = async () => {
      console.log('\n[WebMorph Backend] Shutting down gracefully...');
      server.close(async () => {
        await prisma.$disconnect();
        process.exit(0);
      });
    };

    process.on('SIGINT', shutdown);
    process.on('SIGTERM', shutdown);
  } catch (err) {
    console.error('[WebMorph Backend] Failed to start:', err);
    await prisma.$disconnect();
    process.exit(1);
  }
}

startServer();
