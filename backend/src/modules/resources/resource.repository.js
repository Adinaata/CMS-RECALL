import { prisma } from '../../config/database.js';

export const resourceRepository = {
  async findById(id) {
    return prisma.resource.findUnique({ where: { id } });
  },

  async create(data) {
    return prisma.resource.create({ data });
  },

  async remove(id) {
    return prisma.resource.delete({ where: { id } });
  },
};
