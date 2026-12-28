import { store } from '../../config/database.js';

export const mediaService = {
  async listMedia() {
    return store.media;
  },
};
