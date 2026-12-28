import { apiClient } from '@/services/apiClient';

export const topicsApi = {
  list: () => apiClient.get('/topics'),
  create: (payload) => apiClient.post('/topics', payload),
  update: (id, payload) => apiClient.put(`/topics/${id}`, payload),
  remove: (id) => apiClient.delete(`/topics/${id}`),
};
