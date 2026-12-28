import { useFetch } from '@/hooks/useFetch';
import { conceptsApi } from '../api/conceptsApi';

export function useConcepts(filters = {}) {
  const { q = '', topic = '', tag = '', mastery = '', status = '' } = filters;

  const { data, loading, error, refetch } = useFetch(
    () => conceptsApi.list({ q, topic, tag, mastery, status }),
    [q, topic, tag, mastery, status]
  );

  return {
    concepts: data || [],
    loading,
    error,
    refetch,
  };
}
