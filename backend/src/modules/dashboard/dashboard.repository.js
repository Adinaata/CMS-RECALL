import { prisma } from '../../config/database.js';

export const dashboardRepository = {
  async getSummaryData(now = new Date()) {
    const [
      totalTopics,
      totalConcepts,
      dueCount,
      masteryGroups,
      pinnedConcepts,
      recentLogs,
    ] = await Promise.all([
      prisma.topic.count(),
      prisma.concept.count(),
      prisma.flashcard.count({
        where: { nextReviewAt: { lte: now } },
      }),
      prisma.concept.groupBy({
        by: ['masteryLevel'],
        _count: { _all: true },
      }),
      prisma.concept.findMany({
        where: { isPinned: true },
        take: 6,
        orderBy: { updatedAt: 'desc' },
        select: {
          id: true,
          title: true,
          slug: true,
          summary: true,
          masteryLevel: true,
          topic: {
            select: { id: true, name: true, slug: true, colorAccent: true },
          },
        },
      }),
      prisma.reviewLog.findMany({
        take: 120,
        orderBy: { reviewedAt: 'desc' },
        select: { reviewedAt: true },
      }),
    ]);

    return {
      totalTopics,
      totalConcepts,
      dueCount,
      masteryGroups,
      pinnedConcepts,
      recentLogs,
    };
  },
};
