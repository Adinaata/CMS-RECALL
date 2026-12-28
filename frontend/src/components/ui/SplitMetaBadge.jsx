export function SplitMetaBadge({ label, value, tone = 'default' }) {
  return (
    <span className="ef-split-badge">
      <span className="ef-split-label">{label}</span>
      <span className={`ef-split-value ${tone === 'accent' ? 'accent' : ''}`}>{value}</span>
    </span>
  );
}
