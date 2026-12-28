import { userRepository } from './user.repository.js';

export const userService = {
  async listUsers() {
    return userRepository.findAll();
  },
};
