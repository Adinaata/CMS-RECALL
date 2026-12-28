import { apiClient } from '@/services/apiClient';

export const conceptsApi = {
  list: (params = {}) => {
    const query = new URLSearchParams();
    for (const [k, v] of Object.entries(params)) {
      if (v !== undefined && v !== null && v !== '') {
        query.set(k, String(v));
      }
    }
    const qs = query.toString();
    return apiClient.get(`/concepts${qs ? `?${qs}` : ''}`);
  },
  get: (idOrSlug) => apiClient.get(`/concepts/${idOrSlug}`),
  create: (payload) => apiClient.post('/concepts', payload),
  update: (id, payload) => apiClient.put(`/concepts/${id}`, payload),
  remove: (id) => apiClient.delete(`/concepts/${id}`),
  listTags: () => apiClient.get('/tags'),
  addFlashcard: (conceptId, payload) => apiClient.post(`/concepts/${conceptId}/flashcards`, payload),
  deleteFlashcard: (flashcardId) => apiClient.delete(`/flashcards/${flashcardId}`),
  addResource: (conceptId, payload) => apiClient.post(`/concepts/${conceptId}/resources`, payload),
  deleteResource: (resourceId) => apiClient.delete(`/resources/${resourceId}`),
};
