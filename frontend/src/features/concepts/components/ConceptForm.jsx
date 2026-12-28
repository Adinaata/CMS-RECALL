import { useEffect, useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

export function ConceptForm({ initialConcept, topics = [], onSubmit, submitLabel = 'Simpan Konsep' }) {
  const [title, setTitle] = useState('');
  const [topicId, setTopicId] = useState('');
  const [summary, setSummary] = useState('');
  const [whenToUse, setWhenToUse] = useState('');
  const [contentMd, setContentMd] = useState('');
  const [codeLang, setCodeLang] = useState('jsx');
  const [codeSnippet, setCodeSnippet] = useState('');
  const [gotchas, setGotchas] = useState('');
  const [masteryLevel, setMasteryLevel] = useState('learning');
  const [tagsText, setTagsText] = useState('');
  const [isPinned, setIsPinned] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (initialConcept) {
      setTitle(initialConcept.title || '');
      setTopicId(initialConcept.topicId || initialConcept.topic?.id || '');
      setSummary(initialConcept.summary || '');
      setWhenToUse(initialConcept.whenToUse || '');
      setContentMd(initialConcept.contentMd || '');
      setCodeLang(initialConcept.codeLang || 'jsx');
      setCodeSnippet(initialConcept.codeSnippet || '');
      setGotchas(initialConcept.gotchas || '');
      setMasteryLevel(initialConcept.masteryLevel || 'learning');
      setTagsText((initialConcept.tags || []).map((t) => t.name).join(', '));
      setIsPinned(Boolean(initialConcept.isPinned));
    } else if (topics.length > 0 && !topicId) {
      setTopicId(topics[0].id);
    }
  }, [initialConcept, topics, topicId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const tags = tagsText
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean);

      await onSubmit({
        title,
        topicId,
        summary,
        whenToUse,
        contentMd,
        codeLang,
        codeSnippet,
        gotchas,
        masteryLevel,
        tags,
        isPinned,
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <Card>
      <form onSubmit={handleSubmit}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
          <div className="form-group">
            <label className="form-label" htmlFor="concept-title">
              Judul Konsep
            </label>
            <input
              id="concept-title"
              className="form-input"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Contoh: useEffect"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="concept-topic">
              Topic
            </label>
            <select
              id="concept-topic"
              className="form-select"
              value={topicId}
              onChange={(e) => setTopicId(e.target.value)}
              required
            >
              <option value="" disabled>
                Pilih Topic
              </option>
              {topics.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="concept-mastery">
              Mastery Level
            </label>
            <select
              id="concept-mastery"
              className="form-select"
              value={masteryLevel}
              onChange={(e) => setMasteryLevel(e.target.value)}
            >
              <option value="forgot">Forgot</option>
              <option value="learning">Learning</option>
              <option value="familiar">Familiar</option>
              <option value="mastered">Mastered</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="concept-summary">
            Ringkasan TL;DR (1-2 kalimat)
          </label>
          <input
            id="concept-summary"
            className="form-input"
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            placeholder="Inti konsep agar cepat ingat dalam 5 detik..."
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="concept-when">
            Kapan Dipakai
          </label>
          <input
            id="concept-when"
            className="form-input"
            value={whenToUse}
            onChange={(e) => setWhenToUse(e.target.value)}
            placeholder="Contoh: Saat butuh sinkronisasi dengan API eksternal..."
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '140px 1fr', gap: '1rem' }}>
          <div className="form-group">
            <label className="form-label" htmlFor="concept-lang">
              Bahasa Kode
            </label>
            <input
              id="concept-lang"
              className="form-input"
              value={codeLang}
              onChange={(e) => setCodeLang(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="concept-tags">
              Tags (pisahkan dengan koma)
            </label>
            <input
              id="concept-tags"
              className="form-input"
              value={tagsText}
              onChange={(e) => setTagsText(e.target.value)}
              placeholder="lifecycle, gotcha, performance"
            />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="concept-code">
            Code Snippet
          </label>
          <textarea
            id="concept-code"
            className="form-textarea"
            rows={4}
            style={{ fontFamily: 'var(--ef-font-mono)', fontSize: '0.85rem' }}
            value={codeSnippet}
            onChange={(e) => setCodeSnippet(e.target.value)}
            placeholder="Tempel contoh kode inti..."
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="concept-gotchas">
            Gotchas / Kesalahan Umum
          </label>
          <textarea
            id="concept-gotchas"
            className="form-textarea"
            rows={2}
            value={gotchas}
            onChange={(e) => setGotchas(e.target.value)}
            placeholder="Hal yang sering salah atau terlupa..."
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="concept-content">
            Catatan Lengkap (Markdown)
          </label>
          <textarea
            id="concept-content"
            className="form-textarea"
            rows={4}
            value={contentMd}
            onChange={(e) => setContentMd(e.target.value)}
          />
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={isPinned}
              onChange={(e) => setIsPinned(e.target.checked)}
            />
            <span className="form-label" style={{ margin: 0 }}>
              Pin di Dashboard
            </span>
          </label>

          <Button type="submit" variant="accent" loading={saving}>
            {submitLabel}
          </Button>
        </div>
      </form>
    </Card>
  );
}
