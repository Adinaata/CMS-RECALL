import { Link, NavLink } from 'react-router-dom';
import { NAVIGATION_ITEMS } from '@/config/navigation';

export function Sidebar() {
  return (
    <aside className="cms-rail" aria-label="Primary Navigation">
      <Link to="/" className="cms-brand-mark" title="Recall CMS">
        RC
      </Link>

      <nav className="cms-rail-nav">
        {NAVIGATION_ITEMS.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/'}
            className={({ isActive }) => `cms-rail-link ${isActive ? 'active' : ''}`}
            title={item.label}
          >
            <span>{item.short}</span>
          </NavLink>
        ))}
      </nav>

      <Link to="/review" className="cms-rail-cta">
        Review
      </Link>
    </aside>
  );
}
