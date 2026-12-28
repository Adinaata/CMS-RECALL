import { Router } from 'express';
import { requireAuth } from '../../middlewares/auth.js';
import { validate } from '../../middlewares/validate.js';
import { validateCreateConcept, validateUpdateConcept } from './concept.validator.js';
import {
  listConcepts,
  getConcept,
  createConcept,
  updateConcept,
  deleteConcept,
} from './concept.controller.js';
import { validateCreateFlashcard } from '../flashcards/flashcard.validator.js';
import { createFlashcard } from '../flashcards/flashcard.controller.js';
import { validateCreateResource } from '../resources/resource.validator.js';
import { addResource } from '../resources/resource.controller.js';

export const conceptRouter = Router();

conceptRouter.get('/', listConcepts);
conceptRouter.get('/:idOrSlug', getConcept);
conceptRouter.post('/', requireAuth, validate(validateCreateConcept), createConcept);
conceptRouter.put('/:id', requireAuth, validate(validateUpdateConcept), updateConcept);
conceptRouter.delete('/:id', requireAuth, deleteConcept);

conceptRouter.post(
  '/:id/flashcards',
  requireAuth,
  validate(validateCreateFlashcard),
  createFlashcard
);
conceptRouter.post(
  '/:id/resources',
  requireAuth,
  validate(validateCreateResource),
  addResource
);
