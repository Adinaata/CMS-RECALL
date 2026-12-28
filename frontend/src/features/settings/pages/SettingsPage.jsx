import { Card } from '@/components/ui/Card';
import { env } from '@/config/env';

export function SettingsPage() {
  return (
    <section>
      <div className="page-header">
        <div>
          <h1 className="page-title">Settings</h1>
          <p className="page-subtitle">Konfigurasi dasar website CMS</p>
        </div>
      </div>
      <Card>
        <div className="form-group">
          <label className="form-label">Nama Aplikasi</label>
          <input className="form-input" defaultValue={env.appName} readOnly />
        </div>
        <div className="form-group" style={{ marginBottom: 0 }}>
          <label className="form-label">API Base URL</label>
          <input className="form-input" defaultValue={env.apiBaseUrl} readOnly />
        </div>
      </Card>
    </section>
  );
}
