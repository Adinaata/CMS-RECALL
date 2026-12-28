import { Link } from 'react-router-dom';
import { Card } from '@/components/ui/Card';

export function DueQueueCard({ dueCount = 0, streakDays = 0 }) {
  return (
    <Card
      accent
      className="ef-dot-grid"
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '1rem',
        marginBottom: '1.5rem',
      }}
    >
      <div>
        <p className="ef-telemetry-tag">[ ACTIVE RECALL // QUEUE ]</p>
        <h2 style={{ fontFamily: 'var(--ef-font-display)', fontSize: '1.4rem', marginTop: '0.25rem' }}>
          {dueCount > 0
            ? `${dueCount} kartu siap di-review hari ini`
            : 'Semua kartu sudah ter-review hari ini'}
        </h2>
        <p className="page-subtitle">
          Streak aktif: <strong>{streakDays} hari</strong> — latih ingatan agar konsep lama tidak hilang.
        </p>
      </div>
      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <Link to="/review" className="btn btn-accent">
          Mulai Review Sekarang
        </Link>
        <Link to="/concepts/new" className="btn btn-primary">
          + Tambah Konsep
        </Link>
      </div>
    </Card>
  );
}
