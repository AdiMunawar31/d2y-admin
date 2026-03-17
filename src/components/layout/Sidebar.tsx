// ============================================================
// SIDEBAR — Admin navigation
// Sharp monochrome aesthetic matching design reference
// ============================================================

import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, Globe, Home, User, Briefcase,
  FileText, ShoppingBag, Package, Tag, Receipt,
  Inbox, Users, Settings, ChevronDown, ChevronRight,
  Zap, LogOut,
} from 'lucide-react';
import { cn } from '@/utils';
import { ADMIN_MENU, type MenuItem } from '@/configs/menu.config';
import { useAdminAuth } from '@/core/auth/auth.hooks';

// ─── Icon map ─────────────────────────────────────────────
const ICON_MAP: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  LayoutDashboard, Globe, Home, User, Briefcase,
  FileText, ShoppingBag, Package, Tag, Receipt,
  Inbox, Users, Settings,
};

function NavIcon({ name, size = 16 }: { name: string; size?: number }) {
  const Icon = ICON_MAP[name];
  return Icon ? <Icon size={size} /> : null;
}

// ─── Single nav item ──────────────────────────────────────
function NavItem({ item, depth = 0 }: { item: MenuItem; depth?: number }) {
  const location  = useLocation();
  const hasChildren = !!item.children?.length;

  const isChildActive = item.children?.some((c) =>
    c.path && location.pathname.startsWith(c.path)
  );
  const [open, setOpen] = useState(isChildActive ?? false);

  if (hasChildren) {
    return (
      <div>
        <button
          onClick={() => setOpen((p) => !p)}
          className={cn(
            'w-full flex items-center gap-3 px-3 py-2 rounded-(--adm-radius-md) text-sm font-medium transition-all duration-150',
            'text-(--adm-fg-muted) hover:text-(--adm-fg) hover:bg-(--adm-bg-subtle)',
            isChildActive && 'text-(--adm-fg)',
          )}
        >
          <NavIcon name={item.icon} />
          <span className="flex-1 text-left">{item.label}</span>
          {open
            ? <ChevronDown size={13} className="opacity-50" />
            : <ChevronRight size={13} className="opacity-50" />
          }
        </button>

        {open && (
          <div className="mt-0.5 ml-4 pl-3 border-l border-(--adm-border) space-y-0.5">
            {item.children!.map((child) => (
              <NavItem key={child.key} item={child} depth={depth + 1} />
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <NavLink
      to={item.path ?? '#'}
      className={({ isActive }) =>
        cn(
          'flex items-center gap-3 px-3 py-2 rounded-(--adm-radius-md) text-sm font-medium transition-all duration-150',
          isActive
            ? 'bg-(--adm-primary) text-(--adm-primary-fg)'
            : 'text-(--adm-fg-muted) hover:text-(--adm-fg) hover:bg-(--adm-bg-subtle)',
        )
      }
    >
      <NavIcon name={item.icon} />
      <span className="flex-1">{item.label}</span>
      {item.badge !== undefined && (
        <span className="min-w-[18px] h-[18px] px-1 flex items-center justify-center rounded-full bg-(--adm-danger) text-white text-[10px] font-bold">
          {item.badge}
        </span>
      )}
    </NavLink>
  );
}

// ─── Sidebar component ────────────────────────────────────
export function Sidebar() {
  const { user, logout } = useAdminAuth();

  return (
    <aside
      className="fixed top-0 left-0 h-full flex flex-col border-r z-30"
      style={{
        width:           'var(--adm-sidebar-w)',
        background:      'var(--adm-bg-panel)',
        borderColor:     'var(--adm-border)',
      }}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 py-4 border-b"
           style={{ borderColor: 'var(--adm-border)', height: 'var(--adm-header-h)' }}>
        <div className="w-8 h-8 rounded-(--adm-radius-md) flex items-center justify-center flex-shrink-0"
             style={{ background: 'var(--adm-primary)' }}>
          <Zap size={14} style={{ color: 'var(--adm-primary-fg)' }} />
        </div>
        <div className="flex flex-col min-w-0">
          <span className="text-sm font-bold leading-none tracking-tight truncate"
                style={{ color: 'var(--adm-fg)' }}>
            D2Y Admin
          </span>
          <span className="text-[10px] mt-0.5" style={{ color: 'var(--adm-fg-subtle)' }}>
            CMS Panel
          </span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto no-scrollbar">
        {ADMIN_MENU.map((item) => (
          <NavItem key={item.key} item={item} />
        ))}
      </nav>

      {/* User footer */}
      <div className="px-3 py-3 border-t" style={{ borderColor: 'var(--adm-border)' }}>
        <div className="flex items-center gap-3 px-2 py-2 rounded-(--adm-radius-md)"
             style={{ background: 'var(--adm-bg-subtle)' }}>
          {/* Avatar */}
          <div className="w-8 h-8 rounded-full flex-shrink-0 overflow-hidden"
               style={{ background: 'var(--adm-bg-elevated)' }}>
            {user?.avatar
              ? <img src={user.avatar} alt={user.fullName} className="w-full h-full object-cover" />
              : (
                <div className="w-full h-full flex items-center justify-center text-xs font-bold"
                     style={{ color: 'var(--adm-fg-muted)' }}>
                  {user?.fullName?.charAt(0).toUpperCase() ?? 'A'}
                </div>
              )
            }
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold truncate" style={{ color: 'var(--adm-fg)' }}>
              {user?.fullName ?? 'Admin'}
            </p>
            <p className="text-[10px] truncate" style={{ color: 'var(--adm-fg-subtle)' }}>
              {user?.email ?? ''}
            </p>
          </div>
          <button
            onClick={logout}
            className="p-1 rounded transition-colors hover:bg-(--adm-bg-elevated)"
            title="Logout"
          >
            <LogOut size={13} style={{ color: 'var(--adm-fg-muted)' }} />
          </button>
        </div>
      </div>
    </aside>
  );
}
