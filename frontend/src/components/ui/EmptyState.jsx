import { Card } from './Card';

export function EmptyState({ title, description, action = null }) {
  return (
    <Card className="ef-dot-grid" style={{ textAlign: 'center', padding: '2.5rem 1.5rem' }}>
      <p className="ef-telemetry-tag" style={{ marginBottom: '0.5rem' }}>
        [ STATUS // EMPTY ]
      </p>
      <h2 style={{ fontFamily: 'var(--ef-font-display)', fontSize: '1.2rem', marginBottom: '0.4rem' }}>
        {title}
      </h2>
      {description && (
        <p className="page-subtitle" style={{ maxWidth: '460px', margin: '0 auto 1rem' }}>
          {description}
        </p>
      )}
      {action}
    </Card>
  );
}
