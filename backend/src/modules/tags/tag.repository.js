import { prisma } from '../../config/database.js';
import { slugify } from '../../utils/slugify.js';

export const tagRepository = {
  async findAll() {
    const tags = await prisma.tag.findMany({
      orderBy: { name: 'asc' },
      include: {
        _count: { select: { conceptTags: true } },
      },
    });
    return tags.map(({ _count, ...tag }) => ({
      ...tag,
      conceptCount: _count.conceptTags,
    }));
  },

  async findOrCreateMany(tagInputs = []) {
    const normalized = Array.from(
      new Set(
        tagInputs
          .map((t) => (typeof t === 'string' ? t.trim() : ''))
          .filter(Boolean)
      )
    );

    const tags = [];
    for (const rawName of normalized) {
      const slug = slugify(rawName);
      if (!slug) continue;

      const tag = await prisma.tag.upsert({
        where: { slug },
        update: {},
        create: { name: rawName, slug },
      });
      tags.push(tag);
    }
    return tags;
  },
};
