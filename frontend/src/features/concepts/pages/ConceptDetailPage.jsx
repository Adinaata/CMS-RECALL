import { Link, useNavigate, useParams } from 'react-router-dom';
import { useFetch } from '@/hooks/useFetch';
import { conceptsApi } from '../api/conceptsApi';
import { BracketTitle } from '@/components/ui/BracketTitle';
import { SplitMetaBadge } from '@/components/ui/SplitMetaBadge';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { CodeBlock } from '@/components/ui/CodeBlock';
import { ConceptGuideRenderer, extractHeadings } from '@/components/ui/ConceptGuideRenderer';
import { Button } from '@/components/ui/Button';
import { useToast } from '@/components/ui/Toast';
import { formatRelativeDate } from '@/utils/formatDate';

export function ConceptDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { showToast } = useToast();

  const { data: concept, loading, error } = useFetch(() => conceptsApi.get(slug), [slug]);

  const handleDelete = async () => {
    try {
      await conceptsApi.remove(concept.id);
      showToast('Konsep berhasil dihapus');
      navigate('/concepts');
    } catch (err) {
      showToast(err.message || 'Gagal menghapus konsep (pastikan sudah login)', 'error');
    }
  };

  if (loading) return <p className="page-subtitle">Memuat detail konsep...</p>;
  if (error) return <p className="text-error">{error}</p>;
  if (!concept) return null;

  const toc = extractHeadings(concept.contentMd || '');

  return (
    <section>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.75rem' }}>
        <Link to="/concepts" className="btn btn-secondary btn-sm">
          ← Kembali ke Library
        </Link>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <Link to={`/concepts/${concept.id}/edit`} className="btn btn-primary btn-sm">
            Edit Konsep
          </Link>
          <Button variant="danger" size="sm" onClick={handleDelete}>
            Hapus
          </Button>
        </div>
      </div>

      <BracketTitle
        title={concept.title}
        tag="STUDY-GUIDE"
        counter={formatRelativeDate(concept.nextReviewAt)}
      />

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.25rem', alignItems: 'center' }}>
        <SplitMetaBadge
          label="Topic"
          value={concept.topic?.name || '-'}
          tone={concept.topic?.colorAccent === '#FFFA00' ? 'accent' : 'default'}
        />
        <SplitMetaBadge label="Mastery" value={concept.masteryLevel} />
        <Badge status={concept.status} />
        {(concept.tags || []).map((tag) => (
          <Link
            key={tag.id}
            to={`/concepts?tag=${tag.slug}`}
            className="ef-telemetry-tag"
            style={{ textDecoration: 'none', padding: '0.2rem 0.45rem', border: '1px solid var(--ef-border-light)' }}
          >
            #{tag.name}
          </Link>
        ))}
      </div>

      <div className="split-detail-grid">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
          <Card accent>
            <p className="ef-telemetry-tag" style={{ marginBottom: '0.35rem' }}>
              [ TL;DR // INTI CEPAT ]
            </p>
            <p style={{ fontSize: '1.05rem', fontWeight: 500 }}>{concept.summary}</p>
          </Card>

          {concept.whenToUse && (
            <Card>
              <p className="ef-telemetry-tag" style={{ marginBottom: '0.35rem' }}>
                [ KAPAN DIPAKAI ]
              </p>
              <p>{concept.whenToUse}</p>
            </Card>
          )}

          {concept.codeSnippet && (
            <CodeBlock
              code={concept.codeSnippet}
              language={concept.codeLang || 'jsx'}
              title={`${concept.title.toUpperCase()} // POLA UTAMA`}
            />
          )}

          {concept.contentMd && (
            <Card>
              <ConceptGuideRenderer markdown={concept.contentMd} />
            </Card>
          )}
        </div>

        <aside style={{ display: 'flex', flexDirection: 'column', gap: '1rem', position: 'sticky', top: '76px' }}>
          {toc.length > 0 && (
            <Card>
              <p className="ef-telemetry-tag" style={{ marginBottom: '0.5rem' }}>
                [ ON THIS PAGE ]
              </p>
              <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                {toc.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    style={{
                      fontSize: '0.86rem',
                      textDecoration: 'none',
                      color: 'var(--ef-ink-primary)',
                      padding: '0.2rem 0',
                      borderBottom: '1px dashed var(--ef-border-subtle)',
                    }}
                  >
                    → {item.text}
                  </a>
                ))}
              </nav>
            </Card>
          )}

          {concept.gotchas && (
            <Card style={{ borderLeft: '4px solid var(--ef-accent-yellow)', backgroundColor: '#fffef0' }}>
              <p className="ef-telemetry-tag" style={{ marginBottom: '0.35rem', color: 'var(--ef-ink-black)' }}>
                [ GOTCHAS // JEBAKAN UMUM ]
              </p>
              <p style={{ fontSize: '0.925rem' }}>{concept.gotchas}</p>
            </Card>
          )}

          <Card>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
              <p className="ef-telemetry-tag">[ FLASHCARDS // {concept.flashcards?.length ?? 0} ]</p>
              <Link to="/review" className="btn btn-accent btn-sm">
                Latih Sekarang
              </Link>
            </div>
            {(concept.flashcards || []).length === 0 ? (
              <p className="page-subtitle">Belum ada flashcard untuk konsep ini.</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                {concept.flashcards.map((fc, idx) => (
                  <div
                    key={fc.id}
                    style={{
                      padding: '0.65rem',
                      border: '1px solid var(--ef-border-subtle)',
                      backgroundColor: 'var(--ef-bg-surface)',
                    }}
                  >
                    <div className="ef-telemetry-tag">Q#{idx + 1}</div>
                    <div style={{ fontWeight: 600, fontSize: '0.9rem', marginTop: '0.2rem' }}>{fc.question}</div>
                  </div>
                ))}
              </div>
            )}
          </Card>

          {(concept.resources || []).length > 0 && (
            <Card>
              <p className="ef-telemetry-tag" style={{ marginBottom: '0.5rem' }}>
                [ REFERENSI ]
              </p>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                {concept.resources.map((resItem) => (
                  <li key={resItem.id}>
                    <a
                      href={resItem.url}
                      target="_blank"
                      rel="noreferrer"
                      style={{ fontSize: '0.9rem', fontWeight: 500, textDecoration: 'underline' }}
                    >
                      {resItem.title} ↗
                    </a>
                  </li>
                ))}
              </ul>
            </Card>
          )}
        </aside>
      </div>
    </section>
  );
}
