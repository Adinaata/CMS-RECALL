import { useFetch } from '@/hooks/useFetch';
import { postsApi } from '../api/postsApi';

export function usePosts() {
  const { data, loading, error, refetch } = useFetch(() => postsApi.list());

  const createPost = async (payload) => {
    await postsApi.create(payload);
    await refetch();
  };

  const deletePost = async (id) => {
    await postsApi.remove(id);
    await refetch();
  };

  return {
    posts: data || [],
    loading,
    error,
    refetch,
    createPost,
    deletePost,
  };
}
