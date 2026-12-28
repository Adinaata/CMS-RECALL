import { prisma } from '../../config/database.js';
import { ApiError } from '../../utils/ApiError.js';
import { resourceRepository } from './resource.repository.js';

export const resourceService = {
  async addResource(conceptId, payload) {
    const concept = await prisma.concept.findUnique({ where: { id: conceptId } });
    if (!concept) {
      throw new ApiError(404, 'Concept not found');
    }

    return resourceRepository.create({
      conceptId,
      title: payload.title.trim(),
      url: payload.url.trim(),
      resourceType: payload.resourceType || 'docs',
    });
  },

  async deleteResource(id) {
    const existing = await resourceRepository.findById(id);
    if (!existing) {
      throw new ApiError(404, 'Resource not found');
    }
    await resourceRepository.remove(id);
    return true;
  },
};
