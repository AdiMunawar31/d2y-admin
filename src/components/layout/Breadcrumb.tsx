// ============================================================
// BREADCRUMB — Route-aware breadcrumb navigation
// ============================================================

import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';
import { cn, capitalize } from '@/utils';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items?: BreadcrumbItem[];
  className?: string;
}

/** Auto-generate from pathname, or pass explicit items */
function fromPathname(pathname: string): BreadcrumbItem[] {
  const segments = pathname.replace(/^\//, '').split('/').filter(Boolean);
  return segments.map((seg, i) => ({
    label: capitalize(seg.replace(/-/g, ' ')),
    href:  i < segments.length - 1 ? '/' + segments.slice(0, i + 1).join('/') : undefined,
  }));
}

export function Breadcrumb({ items, className }: BreadcrumbProps) {
  const location = useLocation();
  const crumbs   = items ?? fromPathname(location.pathname);

  return (
    <nav className={cn('flex items-center gap-1', className)} aria-label="breadcrumb">
      <Link
        to="/dashboard"
        className="flex items-center transition-colors"
        style={{ color: 'var(--adm-fg-subtle)' }}
        onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--adm-fg)')}
        onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--adm-fg-subtle)')}
      >
        <Home size={12} />
      </Link>

      {crumbs.map((crumb, i) => (
        <div key={i} className="flex items-center gap-1">
          <ChevronRight size={11} style={{ color: 'var(--adm-fg-subtle)', opacity: 0.5 }} />
          {crumb.href ? (
            <Link
              to={crumb.href}
              className="text-xs font-medium transition-colors"
              style={{ color: 'var(--adm-fg-subtle)' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--adm-fg)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--adm-fg-subtle)')}
            >
              {crumb.label}
            </Link>
          ) : (
            <span className="text-xs font-semibold" style={{ color: 'var(--adm-fg)' }}>
              {crumb.label}
            </span>
          )}
        </div>
      ))}
    </nav>
  );
}
