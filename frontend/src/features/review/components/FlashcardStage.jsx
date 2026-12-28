import { Link } from 'react-router-dom';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { SplitMetaBadge } from '@/components/ui/SplitMetaBadge';

export function FlashcardStage({ card, isFlipped, showHint, onFlip, onToggleHint }) {
  return (
    <Card
      accent
      className="ef-dot-grid"
      style={{
        minHeight: '290px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: '1.25rem',
        padding: '1.75rem',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
        <SplitMetaBadge
          label="Topic"
          value={card.concept?.topic?.name || 'General'}
          tone={card.concept?.topic?.colorAccent === '#FFFA00' ? 'accent' : 'default'}
        />
        {card.concept?.slug && (
          <Link
            to={`/concepts/${card.concept.slug}`}
            className="ef-telemetry-tag"
            style={{ textDecoration: 'underline' }}
          >
            [ {card.concept.title} ] ↗
          </Link>
        )}
      </div>

      <div>
        <p className="ef-telemetry-tag" style={{ marginBottom: '0.4rem' }}>
          {isFlipped ? '[ JAWABAN ]' : '[ PERTANYAAN ]'}
        </p>
        <h2 style={{ fontFamily: 'var(--ef-font-display)', fontSize: '1.35rem', lineHeight: 1.4 }}>
          {card.question}
        </h2>

        {showHint && card.hint && (
          <p
            style={{
              marginTop: '0.75rem',
              padding: '0.5rem 0.75rem',
              backgroundColor: '#fffef0',
              borderLeft: '3px solid var(--ef-accent-yellow)',
              fontSize: '0.88rem',
            }}
          >
            Hint: {card.hint}
          </p>
        )}

        {isFlipped && (
          <div
            style={{
              marginTop: '1rem',
              padding: '1rem',
              backgroundColor: 'var(--ef-bg-white)',
              border: '1px solid var(--ef-ink-black)',
            }}
          >
            <p style={{ fontSize: '1rem', fontWeight: 500 }}>{card.answer}</p>
          </div>
        )}
      </div>

      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
        {!isFlipped && (
          <Button variant="accent" onClick={onFlip}>
            Lihat Jawaban (Space)
          </Button>
        )}
        {card.hint && (
          <Button variant="secondary" onClick={onToggleHint}>
            {showHint ? 'Sembunyikan Hint (H)' : 'Tampilkan Hint (H)'}
          </Button>
        )}
      </div>
    </Card>
  );
}
