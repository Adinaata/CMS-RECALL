import { prisma } from '../../config/database.js';

export const topicRepository = {
  async findAll() {
    const topics = await prisma.topic.findMany({
      orderBy: { name: 'asc' },
      include: {
        _count: { select: { concepts: true } },
      },
    });
    return topics.map(({ _count, ...topic }) => ({
      ...topic,
      conceptCount: _count.concepts,
    }));
  },

  async findById(id) {
    return prisma.topic.findUnique({
      where: { id },
      include: { _count: { select: { concepts: true } } },
    });
  },

  async findBySlug(slug, excludeId = null) {
    return prisma.topic.findFirst({
      where: {
        slug,
        ...(excludeId ? { id: { not: excludeId } } : {}),
      },
    });
  },

  async create(data) {
    return prisma.topic.create({ data });
  },

  async update(id, data) {
    return prisma.topic.update({
      where: { id },
      data,
    });
  },

  async remove(id) {
    return prisma.topic.delete({
      where: { id },
    });
  },
};
