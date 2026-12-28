import { prisma } from '../../config/database.js';
import { ApiError } from '../../utils/ApiError.js';
import { generateUniqueSlug } from '../../utils/slugify.js';
import { tagService } from '../tags/tag.service.js';
import { conceptRepository } from './concept.repository.js';

async function resolveTopicId(topicIdOrSlug) {
  const topic = await prisma.topic.findFirst({
    where: { OR: [{ id: topicIdOrSlug }, { slug: topicIdOrSlug }] },
  });
  if (!topic) {
    throw new ApiError(404, 'Topic not found');
  }
  return topic.id;
}

export const conceptService = {
  async listConcepts(query = {}) {
    const page = Math.max(1, Number(query.page) || 1);
    const limit = Math.min(100, Math.max(1, Number(query.limit) || 20));

    const { items, total } = await conceptRepository.findMany({
      q: query.q?.trim() || '',
      topic: query.topic?.trim() || '',
      tag: query.tag?.trim() || '',
      mastery: query.mastery?.trim() || '',
      status: query.status?.trim() || '',
      pinned: query.pinned,
      page,
      limit,
    });

    return {
      items,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.max(1, Math.ceil(total / limit)),
      },
    };
  },

  async getConcept(idOrSlug) {
    const concept = await conceptRepository.findByIdOrSlug(idOrSlug);
    if (!concept) {
      throw new ApiError(404, 'Concept not found');
    }
    return concept;
  },

  async createConcept(userId, payload) {
    const topicId = await resolveTopicId(payload.topicId || payload.topicSlug);
    const title = payload.title.trim();
    const slug = await generateUniqueSlug(
      payload.slug || title,
      (candidate) => conceptRepository.findBySlug(candidate),
      'concept'
    );

    const tags = Array.isArray(payload.tags) ? await tagService.findOrCreateTags(payload.tags) : [];

    return conceptRepository.create(
      {
        userId,
        topicId,
        title,
        slug,
        summary: payload.summary.trim(),
        whenToUse: payload.whenToUse?.trim() || null,
        contentMd: payload.contentMd || '',
        codeSnippet: payload.codeSnippet || null,
        codeLang: payload.codeLang || 'jsx',
        gotchas: payload.gotchas?.trim() || null,
        masteryLevel: payload.masteryLevel || 'learning',
        status: payload.status || 'published',
        isPinned: Boolean(payload.isPinned),
        nextReviewAt: new Date(),
      },
      tags.map((t) => t.id)
    );
  },

  async updateConcept(id, payload) {
    const existing = await conceptRepository.findById(id);
    if (!existing) {
      throw new ApiError(404, 'Concept not found');
    }

    const data = {};
    if (payload.topicId || payload.topicSlug) {
      data.topicId = await resolveTopicId(payload.topicId || payload.topicSlug);
    }
    if (payload.title !== undefined) data.title = payload.title.trim();
    if (payload.summary !== undefined) data.summary = payload.summary.trim();
    if (payload.whenToUse !== undefined) data.whenToUse = payload.whenToUse?.trim() || null;
    if (payload.contentMd !== undefined) data.contentMd = payload.contentMd;
    if (payload.codeSnippet !== undefined) data.codeSnippet = payload.codeSnippet || null;
    if (payload.codeLang !== undefined) data.codeLang = payload.codeLang;
    if (payload.gotchas !== undefined) data.gotchas = payload.gotchas?.trim() || null;
    if (payload.masteryLevel !== undefined) data.masteryLevel = payload.masteryLevel;
    if (payload.status !== undefined) data.status = payload.status;
    if (payload.isPinned !== undefined) data.isPinned = Boolean(payload.isPinned);

    if (payload.slug !== undefined || payload.title !== undefined) {
      data.slug = await generateUniqueSlug(
        payload.slug || payload.title || existing.title,
        (candidate) => conceptRepository.findBySlug(candidate, id),
        'concept'
      );
    }

    let tagIds = null;
    if (Array.isArray(payload.tags)) {
      const tags = await tagService.findOrCreateTags(payload.tags);
      tagIds = tags.map((t) => t.id);
    }

    return conceptRepository.update(id, data, tagIds);
  },

  async deleteConcept(id) {
    const existing = await conceptRepository.findById(id);
    if (!existing) {
      throw new ApiError(404, 'Concept not found');
    }
    await conceptRepository.remove(id);
    return true;
  },
};
