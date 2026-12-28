import { apiClient } from '@/services/apiClient';

export const authApi = {
  login: (credentials) => apiClient.post('/auth/login', credentials),
  me: () => apiClient.get('/auth/me'),
};
