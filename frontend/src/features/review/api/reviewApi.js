import { apiClient } from '@/services/apiClient';

export const reviewApi = {
  getDue: () => apiClient.get('/reviews/due'),
  submit: (flashcardId, rating) => apiClient.post(`/reviews/${flashcardId}`, { rating }),
  getLogs: () => apiClient.get('/reviews/logs'),
};
