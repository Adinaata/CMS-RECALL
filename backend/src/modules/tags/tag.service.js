import { tagRepository } from './tag.repository.js';

export const tagService = {
  async listTags() {
    return tagRepository.findAll();
  },

  async findOrCreateTags(tagInputs) {
    return tagRepository.findOrCreateMany(tagInputs);
  },
};
