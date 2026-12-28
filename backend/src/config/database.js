import { PrismaClient } from '@prisma/client';
import { env } from './env.js';

export const prisma = new PrismaClient({
  datasources: {
    db: {
      url: env.databaseUrl,
    },
  },
});

/**
 * Legacy in-memory store kept temporarily so existing scaffold routes
 * continue working until Fase 4 migrates them to Prisma repositories.
 */
export const store = {
  posts: [
    {
      id: 'post-1',
      title: 'Selamat Datang di Modular CMS',
      slug: 'selamat-datang-di-modular-cms',
      excerpt: 'Panduan singkat memulai proyek CMS dengan React Vite dan Express.js.',
      content: 'Arsitektur modular memudahkan tim menambah fitur baru tanpa merusak modul yang ada.',
      status: 'published',
      author: 'Admin',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: 'post-2',
      title: 'Arsitektur Feature-Based di Express.js',
      slug: 'arsitektur-feature-based-di-express',
      excerpt: 'Pemisahan layer routes, controller, service, dan repository.',
      content: 'Setiap modul memiliki tanggung jawab tunggal sehingga mudah diuji dan dipelihara.',
      status: 'draft',
      author: 'Editor',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  ],
  pages: [
    {
      id: 'page-1',
      title: 'Beranda',
      slug: 'beranda',
      status: 'published',
      updatedAt: new Date().toISOString(),
    },
    {
      id: 'page-2',
      title: 'Tentang Kami',
      slug: 'tentang-kami',
      status: 'published',
      updatedAt: new Date().toISOString(),
    },
  ],
  media: [
    {
      id: 'media-1',
      filename: 'hero-banner.jpg',
      mimeType: 'image/jpeg',
      size: 245120,
      url: '/uploads/hero-banner.jpg',
      createdAt: new Date().toISOString(),
    },
  ],
  users: [
    {
      id: 'user-1',
      name: 'Admin Utama',
      email: 'admin@cms.local',
      role: 'admin',
      status: 'active',
    },
    {
      id: 'user-2',
      name: 'Editor Konten',
      email: 'editor@cms.local',
      role: 'editor',
      status: 'active',
    },
  ],
};

export async function connectDatabase() {
  await prisma.$connect();
  console.log('[CMS Backend] Database connected via Prisma');
  return true;
}

export async function disconnectDatabase() {
  await prisma.$disconnect();
  console.log('[CMS Backend] Database disconnected');
}
