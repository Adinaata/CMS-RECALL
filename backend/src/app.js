import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { env } from './config/env.js';
import { registerModules } from './modules/index.js';
import { notFoundHandler, errorHandler } from './middlewares/errorHandler.js';

export function createApp() {
  const app = express();

  app.use(helmet());
  app.use(
    cors({
      origin: env.corsOrigin,
      credentials: true,
    })
  );
  app.use(express.json({ limit: '2mb' }));
  app.use(express.urlencoded({ extended: true }));
  app.use(morgan(env.isDev ? 'dev' : 'combined'));

  // Register feature modules under API prefix
  app.use(env.apiPrefix, registerModules());

  // Error handling
  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
