import { apiClient } from '@/services/apiClient';
import { useFetch } from '@/hooks/useFetch';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

export function UsersPage() {
  const { data: users, loading, error } = useFetch(() => apiClient.get('/users'));

  return (
    <section>
      <div className="page-header">
        <div>
          <h1 className="page-title">Users</h1>
          <p className="page-subtitle">Manajemen pengguna dan hak akses CMS</p>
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
                  <th>Nama</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {(users || []).map((user) => (
                  <tr key={user.id}>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td style={{ textTransform: 'capitalize' }}>{user.role}</td>
                    <td>
                      <Badge status={user.status} />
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
