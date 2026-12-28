import { pageRepository } from './page.repository.js';

export const pageService = {
  async listPages() {
    return pageRepository.findAll();
  },
  async createPage(payload) {
    return pageRepository.create({
      title: payload.title,
      slug: payload.slug || payload.title.toLowerCase().trim().replace(/\s+/g, '-'),
      status: payload.status || 'draft',
    });
  },
};
