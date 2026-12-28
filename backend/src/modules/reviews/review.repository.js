import { prisma } from '../../config/database.js';

export const reviewRepository = {
  async findDueFlashcards(now = new Date()) {
    return prisma.flashcard.findMany({
      where: {
        nextReviewAt: { lte: now },
      },
      orderBy: { nextReviewAt: 'asc' },
      include: {
        concept: {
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
        },
      },
    });
  },

  async findFlashcardById(id) {
    return prisma.flashcard.findUnique({ where: { id } });
  },

  async submitReviewTransaction({
    userId,
    flashcard,
    rating,
    sm2Result,
    now,
  }) {
    return prisma.$transaction(async (tx) => {
      const updatedFlashcard = await tx.flashcard.update({
        where: { id: flashcard.id },
        data: {
          easeFactor: sm2Result.easeFactor,
          intervalDays: sm2Result.intervalDays,
          repetitions: sm2Result.repetitions,
          nextReviewAt: sm2Result.nextReviewAt,
        },
      });

      const log = await tx.reviewLog.create({
        data: {
          userId,
          flashcardId: flashcard.id,
          rating,
          previousInterval: flashcard.intervalDays,
          newInterval: sm2Result.intervalDays,
          reviewedAt: now,
        },
      });

      await tx.concept.update({
        where: { id: flashcard.conceptId },
        data: {
          lastReviewedAt: now,
          nextReviewAt: sm2Result.nextReviewAt,
          masteryLevel: sm2Result.masteryLevel,
        },
      });

      return { flashcard: updatedFlashcard, log };
    });
  },

  async findRecentLogs(limit = 30) {
    return prisma.reviewLog.findMany({
      take: limit,
      orderBy: { reviewedAt: 'desc' },
      include: {
        flashcard: {
          select: {
            id: true,
            question: true,
            concept: {
              select: { id: true, title: true, slug: true },
            },
          },
        },
      },
    });
  },
};
