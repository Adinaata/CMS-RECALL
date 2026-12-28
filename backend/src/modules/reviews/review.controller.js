import { ApiResponse } from '../../utils/ApiResponse.js';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { reviewService } from './review.service.js';

export const getDueFlashcards = asyncHandler(async (_req, res) => {
  const flashcards = await reviewService.getDueFlashcards();
  return ApiResponse.success(res, {
    message: 'Due flashcards fetched',
    data: flashcards,
    meta: { total: flashcards.length },
  });
});

export const submitReview = asyncHandler(async (req, res) => {
  const result = await reviewService.submitReview(
    req.user.id,
    req.params.flashcardId,
    req.body.rating
  );
  return ApiResponse.success(res, {
    message: 'Review submitted',
    data: result,
  });
});

export const getReviewLogs = asyncHandler(async (req, res) => {
  const logs = await reviewService.getReviewLogs(req.query.limit);
  return ApiResponse.success(res, {
    message: 'Review logs fetched',
    data: logs,
    meta: { total: logs.length },
  });
});
