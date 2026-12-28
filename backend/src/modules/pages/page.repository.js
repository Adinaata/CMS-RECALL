import { store } from '../../config/database.js';

export const pageRepository = {
  async findAll() {
    return store.pages;
  },
  async create(data) {
    const newPage = {
      id: `page-${Date.now()}`,
      ...data,
      updatedAt: new Date().toISOString(),
    };
    store.pages.unshift(newPage);
    return newPage;
  },
};
