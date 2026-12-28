import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

const LEVELS = [
  { key: 'forgot', label: 'Forgot' },
  { key: 'learning', label: 'Learning' },
  { key: 'familiar', label: 'Familiar' },
  { key: 'mastered', label: 'Mastered' },
];

export function MasteryBreakdown({ breakdown = {} }) {
  return (
    <Card style={{ marginBottom: '1.5rem' }}>
      <p className="ef-telemetry-tag" style={{ marginBottom: '0.75rem' }}>
        [ MASTERY DISTRIBUTION ]
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '0.75rem' }}>
        {LEVELS.map(({ key, label }) => (
          <div
            key={key}
            style={{
              padding: '0.75rem',
              border: '1px solid var(--ef-border-subtle)',
              backgroundColor: 'var(--ef-bg-surface)',
            }}
          >
            <Badge status={key}>{label}</Badge>
            <div style={{ fontFamily: 'var(--ef-font-display)', fontSize: '1.5rem', fontWeight: 700, marginTop: '0.35rem' }}>
              {breakdown[key] ?? 0}
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
