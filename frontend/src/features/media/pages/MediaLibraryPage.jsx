import { apiClient } from '@/services/apiClient';
import { useFetch } from '@/hooks/useFetch';
import { Card } from '@/components/ui/Card';

export function MediaLibraryPage() {
  const { data: media, loading, error } = useFetch(() => apiClient.get('/media'));

  return (
    <section>
      <div className="page-header">
        <div>
          <h1 className="page-title">Media Library</h1>
          <p className="page-subtitle">Kelola aset gambar dan dokumen</p>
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
                  <th>Nama File</th>
                  <th>Tipe</th>
                  <th>Ukuran</th>
                </tr>
              </thead>
              <tbody>
                {(media || []).map((item) => (
                  <tr key={item.id}>
                    <td>{item.filename}</td>
                    <td>{item.mimeType}</td>
                    <td>{Math.round(item.size / 1024)} KB</td>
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
