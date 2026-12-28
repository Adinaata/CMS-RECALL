import dotenv from 'dotenv';

dotenv.config();

const nodeEnv = process.env.NODE_ENV || 'development';
const isProd = nodeEnv === 'production';

if (isProd && !process.env.DATABASE_URL) {
  throw new Error('Missing required env variable: DATABASE_URL');
}

if (isProd && !process.env.JWT_SECRET) {
  throw new Error('Missing required env variable: JWT_SECRET');
}

export const env = {
  port: Number(process.env.PORT) || 5000,
  nodeEnv,
  isDev: nodeEnv === 'development',
  isProd,
  corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  apiPrefix: process.env.API_PREFIX || '/api/v1',
  databaseUrl: process.env.DATABASE_URL || 'file:./dev.db',
  jwtSecret: process.env.JWT_SECRET || 'dev-recall-cms-secret-change-me',
};
