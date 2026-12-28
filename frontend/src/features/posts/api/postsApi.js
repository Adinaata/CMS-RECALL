import { apiClient } from '@/services/apiClient';

export const postsApi = {
  list: () => apiClient.get('/posts'),
  getById: (id) => apiClient.get(`/posts/${id}`),
  create: (payload) => apiClient.post('/posts', payload),
  update: (id, payload) => apiClient.put(`/posts/${id}`, payload),
  remove: (id) => apiClient.delete(`/posts/${id}`),
};
