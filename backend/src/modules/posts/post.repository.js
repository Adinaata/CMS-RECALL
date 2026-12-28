import { store } from '../../config/database.js';

export const postRepository = {
  async findAll() {
    return store.posts;
  },

  async findById(id) {
    return store.posts.find((post) => post.id === id) || null;
  },

  async create(data) {
    const newPost = {
      id: `post-${Date.now()}`,
      ...data,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    store.posts.unshift(newPost);
    return newPost;
  },

  async update(id, data) {
    const index = store.posts.findIndex((post) => post.id === id);
    if (index === -1) return null;

    store.posts[index] = {
      ...store.posts[index],
      ...data,
      updatedAt: new Date().toISOString(),
    };
    return store.posts[index];
  },

  async remove(id) {
    const index = store.posts.findIndex((post) => post.id === id);
    if (index === -1) return false;
    store.posts.splice(index, 1);
    return true;
  },
};
