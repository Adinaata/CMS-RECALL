import { store } from '../../config/database.js';

export const userRepository = {
  async findAll() {
    return store.users;
  },
};
