import { useEffect, useState } from 'react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';

export function TopicFormModal({ open, initialTopic, onClose, onSave }) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [colorAccent, setColorAccent] = useState('#FFFA00');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (initialTopic) {
      setName(initialTopic.name || '');
      setDescription(initialTopic.description || '');
      setColorAccent(initialTopic.colorAccent || '#FFFA00');
    } else {
      setName('');
      setDescription('');
      setColorAccent('#FFFA00');
    }
  }, [initialTopic, open]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onSave({ name, description, colorAccent });
      onClose();
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal open={open} title={initialTopic ? 'Edit Topic' : 'Tambah Topic Baru'} onClose={onClose}>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label" htmlFor="topic-name">
            Nama Topic
          </label>
          <input
            id="topic-name"
            className="form-input"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Contoh: React Hooks"
            required
          />
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="topic-desc">
            Deskripsi
          </label>
          <textarea
            id="topic-desc"
            className="form-textarea"
            rows={2}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="topic-color">
            Warna Aksen
          </label>
          <select
            id="topic-color"
            className="form-select"
            value={colorAccent}
            onChange={(e) => setColorAccent(e.target.value)}
          >
            <option value="#FFFA00">Safety Yellow (#FFFA00)</option>
            <option value="#191919">Obsidian (#191919)</option>
            <option value="#2563EB">Cobalt Blue (#2563EB)</option>
          </select>
        </div>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
          <Button variant="secondary" onClick={onClose}>
            Batal
          </Button>
          <Button type="submit" variant="accent" loading={saving}>
            Simpan
          </Button>
        </div>
      </form>
    </Modal>
  );
}
