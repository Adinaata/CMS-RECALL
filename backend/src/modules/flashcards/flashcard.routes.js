import { Router } from 'express';
import { requireAuth } from '../../middlewares/auth.js';
import { deleteFlashcard } from './flashcard.controller.js';

export const flashcardRouter = Router();

flashcardRouter.delete('/:id', requireAuth, deleteFlashcard);
