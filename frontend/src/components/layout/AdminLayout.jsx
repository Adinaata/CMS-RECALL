import { useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';
import { NAVIGATION_ITEMS } from '@/config/navigation';
import { Button } from '@/components/ui/Button';

export function AdminLayout() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <div className="cms-shell">
      <Sidebar />

      {drawerOpen && (
        <div className="cms-mobile-drawer" onClick={() => setDrawerOpen(false)}>
          <div className="cms-mobile-drawer-panel" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
              <span className="ef-telemetry-tag">NAVIGATION</span>
              <Button variant="secondary" size="sm" onClick={() => setDrawerOpen(false)}>
                X
              </Button>
            </div>
            {NAVIGATION_ITEMS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) => `cms-mobile-nav-link ${isActive ? 'active' : ''}`}
                onClick={() => setDrawerOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </div>
      )}

      <div className="cms-main">
        <Topbar onOpenMenu={() => setDrawerOpen(true)} />
        <main className="cms-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
