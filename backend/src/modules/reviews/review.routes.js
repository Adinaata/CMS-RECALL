import { Router } from 'express';
import { requireAuth } from '../../middlewares/auth.js';
import { validate } from '../../middlewares/validate.js';
import { validateSubmitReview } from './review.validator.js';
import { getDueFlashcards, submitReview, getReviewLogs } from './review.controller.js';

export const reviewRouter = Router();

reviewRouter.get('/due', getDueFlashcards);
reviewRouter.get('/logs', getReviewLogs);
reviewRouter.post('/:flashcardId', requireAuth, validate(validateSubmitReview), submitReview);
