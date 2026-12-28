import { prisma } from '../../config/database.js';

function formatConcept(concept) {
  if (!concept) return null;
  const { conceptTags, _count, ...rest } = concept;
  return {
    ...rest,
    tags: conceptTags ? conceptTags.map((ct) => ct.tag) : [],
    ...(_count ? { flashcardCount: _count.flashcards, resourceCount: _count.resources } : {}),
  };
}

export const conceptRepository = {
  async findMany({ q, topic, tag, mastery, status, pinned, page = 1, limit = 20 }) {
    const where = {};

    if (q) {
      where.OR = [
        { title: { contains: q } },
        { summary: { contains: q } },
        { whenToUse: { contains: q } },
        { contentMd: { contains: q } },
        { gotchas: { contains: q } },
      ];
    }

    if (topic) {
      where.topic = {
        OR: [{ id: topic }, { slug: topic }],
      };
    }

    if (tag) {
      where.conceptTags = {
        some: {
          tag: {
            OR: [{ id: tag }, { slug: tag }],
          },
        },
      };
    }

    if (mastery) {
      where.masteryLevel = mastery;
    }

    if (status) {
      where.status = status;
    }

    if (pinned !== undefined && pinned !== '') {
      where.isPinned = pinned === 'true' || pinned === true;
    }

    const skip = (page - 1) * limit;

    const [items, total] = await Promise.all([
      prisma.concept.findMany({
        where,
        skip,
        take: limit,
        orderBy: [{ isPinned: 'desc' }, { updatedAt: 'desc' }],
        include: {
          topic: {
            select: { id: true, name: true, slug: true, colorAccent: true, icon: true },
          },
          conceptTags: {
            include: { tag: true },
          },
          _count: {
            select: { flashcards: true, resources: true },
          },
        },
      }),
      prisma.concept.count({ where }),
    ]);

    return {
      items: items.map(formatConcept),
      total,
    };
  },

  async findByIdOrSlug(idOrSlug) {
    const concept = await prisma.concept.findFirst({
      where: {
        OR: [{ id: idOrSlug }, { slug: idOrSlug }],
      },
      include: {
        topic: true,
        conceptTags: { include: { tag: true } },
        flashcards: { orderBy: { createdAt: 'asc' } },
        resources: { orderBy: { createdAt: 'asc' } },
      },
    });
    return formatConcept(concept);
  },

  async findById(id) {
    return prisma.concept.findUnique({ where: { id } });
  },

  async findBySlug(slug, excludeId = null) {
    return prisma.concept.findFirst({
      where: {
        slug,
        ...(excludeId ? { id: { not: excludeId } } : {}),
      },
    });
  },

  async create(data, tagIds = []) {
    const created = await prisma.concept.create({
      data: {
        ...data,
        ...(tagIds.length > 0
          ? {
              conceptTags: {
                create: tagIds.map((tagId) => ({ tagId })),
              },
            }
          : {}),
      },
      include: {
        topic: true,
        conceptTags: { include: { tag: true } },
      },
    });
    return formatConcept(created);
  },

  async update(id, data, tagIds = null) {
    const updated = await prisma.$transaction(async (tx) => {
      if (tagIds !== null) {
        await tx.conceptTag.deleteMany({ where: { conceptId: id } });
      }

      return tx.concept.update({
        where: { id },
        data: {
          ...data,
          ...(tagIds !== null && tagIds.length > 0
            ? {
                conceptTags: {
                  create: tagIds.map((tagId) => ({ tagId })),
                },
              }
            : {}),
        },
        include: {
          topic: true,
          conceptTags: { include: { tag: true } },
        },
      });
    });

    return formatConcept(updated);
  },

  async remove(id) {
    return prisma.concept.delete({ where: { id } });
  },
};
