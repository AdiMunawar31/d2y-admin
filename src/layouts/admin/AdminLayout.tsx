// ============================================================
// ADMIN LAYOUT — Main shell with sidebar + navbar + content
// ============================================================

import { Outlet } from 'react-router-dom';
import { Sidebar } from '@/components/layout/Sidebar';
import { Navbar }  from '@/components/layout/Navbar';

export function AdminLayout() {
  return (
    <div className="relative flex min-h-screen" style={{ background: 'var(--adm-bg)' }}>
      {/* Sidebar — fixed left */}
      <Sidebar />

      {/* Content area — offset by sidebar width */}
      <div className="flex-1 flex flex-col" style={{ marginLeft: 'var(--adm-sidebar-w)' }}>
        {/* Sticky top header */}
        <Navbar />

        {/* Page content */}
        <main
          className="flex-1 p-8"
          style={{ marginTop: 'var(--adm-header-h)' }}
        >
          <div className="max-w-7xl mx-auto animate-fade-in">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
