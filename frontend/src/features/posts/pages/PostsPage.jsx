import { usePosts } from '../hooks/usePosts';
import { PostForm } from '../components/PostForm';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';

export function PostsPage() {
  const { posts, loading, error, createPost, deletePost } = usePosts();

  return (
    <section>
      <div className="page-header">
        <div>
          <h1 className="page-title">Posts</h1>
          <p className="page-subtitle">Kelola artikel dan publikasi konten</p>
        </div>
      </div>

      <PostForm onSubmit={createPost} />

      <Card>
        {loading && <p className="page-subtitle">Memuat data...</p>}
        {error && <p className="text-error">{error}</p>}
        {!loading && !error && (
          <div className="table-wrapper">
            <table className="cms-table">
              <thead>
                <tr>
                  <th>Judul</th>
                  <th>Slug</th>
                  <th>Status</th>
                  <th>Author</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {posts.map((post) => (
                  <tr key={post.id}>
                    <td>{post.title}</td>
                    <td>{post.slug}</td>
                    <td>
                      <Badge status={post.status} />
                    </td>
                    <td>{post.author}</td>
                    <td>
                      <Button variant="danger" onClick={() => deletePost(post.id)}>
                        Hapus
                      </Button>
                    </td>
                  </tr>
                ))}
                {posts.length === 0 && (
                  <tr>
                    <td colSpan={5} style={{ textAlign: 'center', color: '#64748b' }}>
                      Belum ada post.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </section>
  );
}
