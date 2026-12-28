import { topicRepository } from './topic.repository.js';
import { ApiError } from '../../utils/ApiError.js';
import { generateUniqueSlug } from '../../utils/slugify.js';

export const topicService = {
  async listTopics() {
    return topicRepository.findAll();
  },

  async createTopic(userId, payload) {
    const name = payload.name.trim();
    const slug = await generateUniqueSlug(
      payload.slug || name,
      (candidate) => topicRepository.findBySlug(candidate),
      'topic'
    );

    return topicRepository.create({
      userId,
      name,
      slug,
      description: payload.description?.trim() || null,
      colorAccent: payload.colorAccent || '#FFFA00',
      icon: payload.icon?.trim() || null,
    });
  },

  async updateTopic(id, payload) {
    const existing = await topicRepository.findById(id);
    if (!existing) {
      throw new ApiError(404, 'Topic not found');
    }

    const data = {};
    if (payload.name !== undefined) data.name = payload.name.trim();
    if (payload.description !== undefined) data.description = payload.description?.trim() || null;
    if (payload.colorAccent !== undefined) data.colorAccent = payload.colorAccent;
    if (payload.icon !== undefined) data.icon = payload.icon?.trim() || null;

    if (payload.slug !== undefined || payload.name !== undefined) {
      data.slug = await generateUniqueSlug(
        payload.slug || payload.name || existing.name,
        (candidate) => topicRepository.findBySlug(candidate, id),
        'topic'
      );
    }

    return topicRepository.update(id, data);
  },

  async deleteTopic(id) {
    const existing = await topicRepository.findById(id);
    if (!existing) {
      throw new ApiError(404, 'Topic not found');
    }
    if (existing._count.concepts > 0) {
      throw new ApiError(409, 'Cannot delete topic that still has concepts');
    }
    await topicRepository.remove(id);
    return true;
  },
};
