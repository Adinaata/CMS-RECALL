import { Link } from 'react-router-dom';
import { useAuth } from '@/features/auth/context/AuthContext';
import { Button } from '@/components/ui/Button';

export function Topbar({ onOpenMenu }) {
  const { user, logout } = useAuth();

  return (
    <header className="cms-topbar">
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <Button
          variant="secondary"
          size="sm"
          className="cms-mobile-menu-btn"
          onClick={onOpenMenu}
          aria-label="Open menu"
        >
          MENU
        </Button>
        <span className="ef-telemetry-tag">[ RECALL-CMS // KNOWLEDGE ARCHIVE ]</span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
        <Link to="/review" className="btn btn-accent btn-sm">
          Mulai Review
        </Link>
        {user ? (
          <>
            <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>{user.name || user.email}</span>
            <Button variant="secondary" size="sm" onClick={logout}>
              Logout
            </Button>
          </>
        ) : (
          <Link to="/login" className="btn btn-secondary btn-sm">
            Login
          </Link>
        )}
      </div>
    </header>
  );
}
