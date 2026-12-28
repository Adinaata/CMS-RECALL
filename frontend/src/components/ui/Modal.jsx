import { Button } from './Button';

export function Modal({ open, title, onClose, children }) {
  if (!open) return null;

  return (
    <div className="ef-modal-backdrop" role="dialog" aria-modal="true" aria-label={title}>
      <div className="ef-modal">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '1rem',
            paddingBottom: '0.65rem',
            borderBottom: '1px solid var(--ef-border-subtle)',
          }}
        >
          <h2 style={{ fontFamily: 'var(--ef-font-display)', fontSize: '1.15rem' }}>{title}</h2>
          <Button variant="secondary" size="sm" onClick={onClose}>
            Tutup
          </Button>
        </div>
        {children}
      </div>
    </div>
  );
}
