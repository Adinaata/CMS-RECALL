import { prisma } from '../../config/database.js';
import { ApiError } from '../../utils/ApiError.js';
import { flashcardRepository } from './flashcard.repository.js';

export const flashcardService = {
  async createFlashcard(conceptId, payload) {
    const concept = await prisma.concept.findUnique({ where: { id: conceptId } });
    if (!concept) {
      throw new ApiError(404, 'Concept not found');
    }

    return flashcardRepository.create({
      conceptId,
      question: payload.question.trim(),
      answer: payload.answer.trim(),
      hint: payload.hint?.trim() || null,
    });
  },

  async deleteFlashcard(id) {
    const existing = await flashcardRepository.findById(id);
    if (!existing) {
      throw new ApiError(404, 'Flashcard not found');
    }
    await flashcardRepository.remove(id);
    return true;
  },
};
