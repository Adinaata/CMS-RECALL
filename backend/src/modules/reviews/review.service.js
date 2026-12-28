import { ApiError } from '../../utils/ApiError.js';
import { calculateSm2 } from './sm2.js';
import { reviewRepository } from './review.repository.js';

export const reviewService = {
  async getDueFlashcards() {
    return reviewRepository.findDueFlashcards(new Date());
  },

  async submitReview(userId, flashcardId, rating) {
    const flashcard = await reviewRepository.findFlashcardById(flashcardId);
    if (!flashcard) {
      throw new ApiError(404, 'Flashcard not found');
    }

    const now = new Date();
    const sm2Result = calculateSm2({
      rating,
      easeFactor: flashcard.easeFactor,
      intervalDays: flashcard.intervalDays,
      repetitions: flashcard.repetitions,
      now,
    });

    return reviewRepository.submitReviewTransaction({
      userId,
      flashcard,
      rating,
      sm2Result,
      now,
    });
  },

  async getReviewLogs(limit = 30) {
    const safeLimit = Math.min(100, Math.max(1, Number(limit) || 30));
    return reviewRepository.findRecentLogs(safeLimit);
  },
};
