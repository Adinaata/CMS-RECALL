export function BracketTitle({ title, tag = 'REC', counter, accentRule = true }) {
  return (
    <div className="ef-bracket-header">
      <div className="ef-bracket-meta">
        {tag && (
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
            <span className="ef-rec-dot" />
            <span>[ {tag} ]</span>
          </span>
        )}
        {counter && <span>{counter}</span>}
      </div>
      <h1 className="ef-bracket-title">
        <span className="ef-bracket-char">[</span>
        <span>{title}</span>
        <span className="ef-bracket-char">]</span>
      </h1>
      {accentRule && <div className="ef-chromatic-rule" />}
    </div>
  );
}
