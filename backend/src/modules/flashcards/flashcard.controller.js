import { ApiResponse } from '../../utils/ApiResponse.js';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { flashcardService } from './flashcard.service.js';

export const createFlashcard = asyncHandler(async (req, res) => {
  const flashcard = await flashcardService.createFlashcard(req.params.id, req.body);
  return ApiResponse.created(res, flashcard, 'Flashcard created');
});

export const deleteFlashcard = asyncHandler(async (req, res) => {
  await flashcardService.deleteFlashcard(req.params.id);
  return ApiResponse.success(res, { message: 'Flashcard deleted', data: null });
});
