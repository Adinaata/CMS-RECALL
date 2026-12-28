import { Link } from 'react-router-dom';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { SplitMetaBadge } from '@/components/ui/SplitMetaBadge';
import { Button } from '@/components/ui/Button';
import { formatRelativeDate } from '@/utils/formatDate';

export function ConceptCard({ concept, onTogglePin }) {
  return (
    <Card
      accent={concept.isPinned}
      style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', justifyContent: 'space-between' }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
          <SplitMetaBadge
            label="Topic"
            value={concept.topic?.name || '-'}
            tone={concept.topic?.colorAccent === '#FFFA00' ? 'accent' : 'default'}
          />
          <Badge status={concept.masteryLevel} />
        </div>

        <Link
          to={`/concepts/${concept.slug}`}
          style={{
            fontFamily: 'var(--ef-font-display)',
            fontSize: '1.18rem',
            fontWeight: 700,
            textDecoration: 'none',
          }}
        >
          [ {concept.title} ]
        </Link>

        <p
          className="page-subtitle"
          style={{
            fontSize: '0.88rem',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {concept.summary}
        </p>

        {concept.tags?.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
            {concept.tags.map((tag) => (
              <span key={tag.id} className="ef-telemetry-tag">
                #{tag.slug}
              </span>
            ))}
          </div>
        )}
      </div>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingTop: '0.65rem',
          borderTop: '1px solid var(--ef-border-subtle)',
          gap: '0.5rem',
        }}
      >
        <span className="ef-telemetry-tag">{formatRelativeDate(concept.nextReviewAt)}</span>
        <div style={{ display: 'flex', gap: '0.4rem' }}>
          {onTogglePin && (
            <Button
              variant={concept.isPinned ? 'accent' : 'secondary'}
              size="sm"
              onClick={() => onTogglePin(concept)}
            >
              {concept.isPinned ? 'Pinned' : 'Pin'}
            </Button>
          )}
          <Link to={`/concepts/${concept.slug}`} className="btn btn-primary btn-sm">
            Buka
          </Link>
        </div>
      </div>
    </Card>
  );
}
