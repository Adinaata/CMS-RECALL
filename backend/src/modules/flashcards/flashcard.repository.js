import { prisma } from '../../config/database.js';

export const flashcardRepository = {
  async findById(id) {
    return prisma.flashcard.findUnique({ where: { id } });
  },

  async create(data) {
    return prisma.flashcard.create({ data });
  },

  async remove(id) {
    return prisma.flashcard.delete({ where: { id } });
  },
};
