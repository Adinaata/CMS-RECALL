import { createApp } from './app.js';
import { env } from './config/env.js';
import { connectDatabase, disconnectDatabase } from './config/database.js';

async function bootstrap() {
  await connectDatabase();

  const app = createApp();
  const server = app.listen(env.port, () => {
    console.log(`[CMS Backend] Running at http://localhost:${env.port}${env.apiPrefix}`);
  });

  const shutdown = (signal) => {
    console.log(`[CMS Backend] ${signal} received, shutting down gracefully...`);
    server.close(async () => {
      await disconnectDatabase();
      process.exit(0);
    });
  };

  process.on('SIGINT', () => shutdown('SIGINT'));
  process.on('SIGTERM', () => shutdown('SIGTERM'));
}

bootstrap().catch(async (error) => {
  console.error('[CMS Backend] Failed to start:', error);
  await disconnectDatabase().catch(() => { });
  process.exit(1);
});
