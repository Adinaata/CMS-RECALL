import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useFetch } from '@/hooks/useFetch';
import { topicsApi } from '../api/topicsApi';
import { TopicFormModal } from '../components/TopicFormModal';
import { BracketTitle } from '@/components/ui/BracketTitle';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { SplitMetaBadge } from '@/components/ui/SplitMetaBadge';
import { useToast } from '@/components/ui/Toast';

export function TopicsPage() {
  const { data: topics, loading, error, refetch } = useFetch(() => topicsApi.list());
  const { showToast } = useToast();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTopic, setEditingTopic] = useState(null);

  const handleSave = async (payload) => {
    try {
      if (editingTopic) {
        await topicsApi.update(editingTopic.id, payload);
        showToast('Topic diperbarui');
      } else {
        await topicsApi.create(payload);
        showToast('Topic ditambahkan');
      }
      await refetch();
    } catch (err) {
      showToast(err.message || 'Gagal menyimpan topic (pastikan sudah login)', 'error');
      throw err;
    }
  };

  const handleDelete = async (id) => {
    try {
      await topicsApi.remove(id);
      showToast('Topic dihapus');
      await refetch();
    } catch (err) {
      showToast(err.message || 'Gagal menghapus topic', 'error');
    }
  };

  return (
    <section>
      <div className="page-header">
        <BracketTitle title="Topics" tag="TAXONOMY" counter={`${topics?.length ?? 0} ITEMS`} />
        <Button
          variant="accent"
          onClick={() => {
            setEditingTopic(null);
            setModalOpen(true);
          }}
        >
          + Topic Baru
        </Button>
      </div>

      {loading && <p className="page-subtitle">Memuat topics...</p>}
      {error && <p className="text-error">{error}</p>}

      <div className="grid-concepts">
        {(topics || []).map((topic) => (
          <Card key={topic.id} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <SplitMetaBadge
                label="Concepts"
                value={String(topic.conceptCount ?? 0)}
                tone={topic.colorAccent === '#FFFA00' ? 'accent' : 'default'}
              />
              <span
                style={{
                  width: 14,
                  height: 14,
                  backgroundColor: topic.colorAccent || '#FFFA00',
                  border: '1px solid #000',
                }}
              />
            </div>

            <Link
              to={`/concepts?topic=${topic.slug}`}
              style={{ fontFamily: 'var(--ef-font-display)', fontSize: '1.15rem', fontWeight: 700, textDecoration: 'none' }}
            >
              [ {topic.name} ]
            </Link>
            <p className="page-subtitle" style={{ fontSize: '0.875rem', flex: 1 }}>
              {topic.description || 'Tidak ada deskripsi.'}
            </p>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  setEditingTopic(topic);
                  setModalOpen(true);
                }}
              >
                Edit
              </Button>
              <Button variant="danger" size="sm" onClick={() => handleDelete(topic.id)}>
                Hapus
              </Button>
            </div>
          </Card>
        ))}
      </div>

      <TopicFormModal
        open={modalOpen}
        initialTopic={editingTopic}
        onClose={() => setModalOpen(false)}
        onSave={handleSave}
      />
    </section>
  );
}
