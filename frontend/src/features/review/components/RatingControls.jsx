import { Button } from '@/components/ui/Button';

const RATINGS = [
  { key: 'again', label: 'Again [1]', variant: 'danger' },
  { key: 'hard', label: 'Hard [2]', variant: 'secondary' },
  { key: 'good', label: 'Good [3]', variant: 'primary' },
  { key: 'easy', label: 'Easy [4]', variant: 'accent' },
];

export function RatingControls({ onRate, disabled }) {
  return (
    <div style={{ marginTop: '1rem' }}>
      <p className="ef-telemetry-tag" style={{ marginBottom: '0.5rem' }}>
        [ SEBERAPA INGAT KONSEP INI? ]
      </p>
      <div className="ef-rating-grid">
        {RATINGS.map((r) => (
          <Button
            key={r.key}
            variant={r.variant}
            disabled={disabled}
            onClick={() => onRate(r.key)}
          >
            {r.label}
          </Button>
        ))}
      </div>
    </div>
  );
}
