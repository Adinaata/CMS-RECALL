import { postRepository } from './post.repository.js';
import { ApiError } from '../../utils/ApiError.js';

function toSlug(text) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-');
}

export const postService = {
  async listPosts() {
    return postRepository.findAll();
  },

  async getPostById(id) {
    const post = await postRepository.findById(id);
    if (!post) throw new ApiError(404, 'Post not found');
    return post;
  },

  async createPost(payload) {
    const title = payload.title.trim();
    return postRepository.create({
      title,
      slug: payload.slug ? toSlug(payload.slug) : toSlug(title),
      excerpt: payload.excerpt || '',
      content: payload.content || '',
      status: payload.status || 'draft',
      author: payload.author || 'Admin',
    });
  },

  async updatePost(id, payload) {
    const existing = await postRepository.findById(id);
    if (!existing) throw new ApiError(404, 'Post not found');

    const updateData = { ...payload };
    if (payload.title && !payload.slug) {
      updateData.slug = toSlug(payload.title);
    }

    return postRepository.update(id, updateData);
  },

  async deletePost(id) {
    const removed = await postRepository.remove(id);
    if (!removed) throw new ApiError(404, 'Post not found');
    return true;
  },
};
