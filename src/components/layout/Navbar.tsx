// ============================================================
// NAVBAR — Admin top header
// ============================================================

import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Search, Bell, Sun, Moon, HelpCircle } from 'lucide-react';
import { cn } from '@/utils';
import { useAdminTheme } from '@/core/theme/theme.provider';
import { ADMIN_MENU } from '@/configs/menu.config';

// ─── Breadcrumb resolver ──────────────────────────────────
function resolveLabel(pathname: string): { section: string; page: string } {
  for (const item of ADMIN_MENU) {
    if (item.path === pathname) return { section: 'Menu', page: item.label };
    if (item.children) {
      for (const child of item.children) {
        if (child.path === pathname) return { section: item.label, page: child.label };
      }
    }
  }
  const parts = pathname.replace(/^\//, '').split('/');
  return {
    section: 'Pages',
    page:    parts[parts.length - 1]
        ? parts[parts.length - 1].charAt(0).toUpperCase() + parts[parts.length - 1].slice(1)
        : 'Dashboard',
  };
}

export function Navbar() {
  const { theme, toggleTheme } = useAdminTheme();
  const location = useLocation();
  const [search, setSearch] = useState('');

  const { section, page } = resolveLabel(location.pathname);

  return (
    <header
      className={cn(
        'fixed top-0 right-0 z-20 flex items-center justify-between px-8 border-b adm-glass',
      )}
      style={{
        left:        'var(--adm-sidebar-w)',
        height:      'var(--adm-header-h)',
        borderColor: 'var(--adm-border)',
      }}
    >
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm">
        <span style={{ color: 'var(--adm-fg-subtle)' }}>{section}</span>
        <span style={{ color: 'var(--adm-border-strong)' }}>/</span>
        <span className="font-semibold" style={{ color: 'var(--adm-fg)' }}>{page}</span>
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-2">
        {/* Search */}
        <div className="relative hidden md:flex items-center">
          <Search
            size={14}
            className="absolute left-3 pointer-events-none"
            style={{ color: 'var(--adm-fg-subtle)' }}
          />
          <input
            type="text"
            placeholder="Search data..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className={cn(
              'h-9 w-56 pl-9 pr-4 text-sm rounded-(--adm-radius-lg) border-0',
              'focus:outline-none focus:ring-1 focus:ring-(--adm-primary)',
              'transition-all duration-150',
            )}
            style={{
              background: 'var(--adm-bg-subtle)',
              color:      'var(--adm-fg)',
            }}
          />
        </div>

        {/* Icon buttons */}
        {[
          { Icon: Bell,       title: 'Notifications' },
          { Icon: HelpCircle, title: 'Help'          },
        ].map(({ Icon, title }) => (
          <button
            key={title}
            title={title}
            className="w-9 h-9 flex items-center justify-center rounded-(--adm-radius-md) transition-colors"
            style={{ color: 'var(--adm-fg-muted)' }}
            onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--adm-bg-subtle)')}
            onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
          >
            <Icon size={16} />
          </button>
        ))}

        {/* Theme toggle */}
        <button
          onClick={toggleTheme}
          title="Toggle theme"
          className="w-9 h-9 flex items-center justify-center rounded-(--adm-radius-md) transition-colors"
          style={{ color: 'var(--adm-fg-muted)' }}
          onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--adm-bg-subtle)')}
          onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
        >
          {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
        </button>
      </div>
    </header>
  );
}
