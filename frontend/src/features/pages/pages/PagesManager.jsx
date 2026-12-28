import { apiClient } from '@/services/apiClient';
import { useFetch } from '@/hooks/useFetch';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

export function PagesManager() {
  const { data: pages, loading, error } = useFetch(() => apiClient.get('/pages'));

  return (
    <section>
      <div className="page-header">
        <div>
          <h1 className="page-title">Pages</h1>
          <p className="page-subtitle">Kelola halaman statis website</p>
        </div>
      </div>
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
                </tr>
              </thead>
              <tbody>
                {(pages || []).map((page) => (
                  <tr key={page.id}>
                    <td>{page.title}</td>
                    <td>/{page.slug}</td>
                    <td>
                      <Badge status={page.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </section>
  );
}
