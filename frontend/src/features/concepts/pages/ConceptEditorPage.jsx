import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useFetch } from '@/hooks/useFetch';
import { topicsApi } from '@/features/topics/api/topicsApi';
import { conceptsApi } from '../api/conceptsApi';
import { ConceptForm } from '../components/ConceptForm';
import { BracketTitle } from '@/components/ui/BracketTitle';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { useToast } from '@/components/ui/Toast';

export function ConceptEditorPage() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const { showToast } = useToast();

  const { data: topics } = useFetch(() => topicsApi.list());
  const { data: concept, refetch } = useFetch(
    () => (isEdit ? conceptsApi.get(id) : Promise.resolve({ data: null })),
    [id, isEdit]
  );

  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [hint, setHint] = useState('');

  const handleSaveConcept = async (payload) => {
    try {
      if (isEdit) {
        const res = await conceptsApi.update(id, payload);
        showToast('Konsep diperbarui');
        navigate(`/concepts/${res.data.slug}`);
      } else {
        const res = await conceptsApi.create(payload);
        showToast('Konsep baru dibuat');
        navigate(`/concepts/${res.data.slug}`);
      }
    } catch (err) {
      showToast(err.message || 'Gagal menyimpan (pastikan sudah login)', 'error');
      throw err;
    }
  };

  const handleAddFlashcard = async (e) => {
    e.preventDefault();
    try {
      await conceptsApi.addFlashcard(id, { question, answer, hint });
      setQuestion('');
      setAnswer('');
      setHint('');
      showToast('Flashcard ditambahkan');
      await refetch();
    } catch (err) {
      showToast(err.message || 'Gagal menambah flashcard', 'error');
    }
  };

  const handleDeleteFlashcard = async (flashcardId) => {
    try {
      await conceptsApi.deleteFlashcard(flashcardId);
      showToast('Flashcard dihapus');
      await refetch();
    } catch (err) {
      showToast(err.message || 'Gagal menghapus flashcard', 'error');
    }
  };

  return (
    <section>
      <div style={{ marginBottom: '1rem' }}>
        <Link to="/concepts" className="btn btn-secondary btn-sm">
          ← Kembali ke Library
        </Link>
      </div>

      <BracketTitle
        title={isEdit ? `Edit: ${concept?.title || '...'}` : 'Konsep Baru'}
        tag="CMS-EDITOR"
      />

      <ConceptForm
        initialConcept={isEdit ? concept : null}
        topics={topics || []}
        onSubmit={handleSaveConcept}
        submitLabel={isEdit ? 'Perbarui Konsep' : 'Simpan Konsep'}
      />

      {isEdit && concept && (
        <Card style={{ marginTop: '1.5rem' }}>
          <p className="ef-telemetry-tag" style={{ marginBottom: '0.75rem' }}>
            [ FLASHCARD MANAGER // ACTIVE RECALL ]
          </p>

          <form onSubmit={handleAddFlashcard} style={{ marginBottom: '1rem' }}>
            <div className="form-group">
              <label className="form-label" htmlFor="fc-question">
                Pertanyaan
              </label>
              <input
                id="fc-question"
                className="form-input"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="fc-answer">
                Jawaban Ringkas
              </label>
              <textarea
                id="fc-answer"
                className="form-textarea"
                rows={2}
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="fc-hint">
                Hint (Opsional)
              </label>
              <input
                id="fc-hint"
                className="form-input"
                value={hint}
                onChange={(e) => setHint(e.target.value)}
              />
            </div>
            <Button type="submit" variant="primary" size="sm">
              + Tambah Flashcard
            </Button>
          </form>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {(concept.flashcards || []).map((fc) => (
              <div
                key={fc.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '0.65rem',
                  border: '1px solid var(--ef-border-subtle)',
                  gap: '0.75rem',
                }}
              >
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{fc.question}</div>
                  <div className="page-subtitle" style={{ fontSize: '0.82rem' }}>
                    {fc.answer}
                  </div>
                </div>
                <Button variant="danger" size="sm" onClick={() => handleDeleteFlashcard(fc.id)}>
                  Hapus
                </Button>
              </div>
            ))}
          </div>
        </Card>
      )}
    </section>
  );
}
