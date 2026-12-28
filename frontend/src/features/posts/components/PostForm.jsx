import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

export function PostForm({ onSubmit }) {
  const [title, setTitle] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [status, setStatus] = useState('draft');
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    setSaving(true);
    try {
      await onSubmit({ title, excerpt, status });
      setTitle('');
      setExcerpt('');
      setStatus('draft');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Card className="post-form-card" style={{ marginBottom: '1.5rem' }}>
      <h2 style={{ fontSize: '1.05rem', marginBottom: '1rem' }}>Buat Post Baru</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label" htmlFor="post-title">
            Judul
          </label>
          <input
            id="post-title"
            className="form-input"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Masukkan judul artikel..."
            required
          />
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="post-excerpt">
            Ringkasan
          </label>
          <textarea
            id="post-excerpt"
            className="form-textarea"
            rows={2}
            value={excerpt}
            onChange={(e) => setExcerpt(e.target.value)}
            placeholder="Ringkasan singkat artikel..."
          />
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="post-status">
            Status
          </label>
          <select
            id="post-status"
            className="form-select"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="draft">Draft</option>
            <option value="published">Published</option>
          </select>
        </div>
        <Button type="submit" disabled={saving}>
          {saving ? 'Menyimpan...' : 'Simpan Post'}
        </Button>
      </form>
    </Card>
  );
}
