// ============================================================
// EMPTY STATE — Generic empty/no-data component
// ============================================================

import type { ReactNode } from 'react';
import { Inbox } from 'lucide-react';

interface EmptyStateProps {
  icon?:        ReactNode;
  title?:       string;
  description?: string;
  action?:      ReactNode;
  className?:   string;
}

export function EmptyState({
  icon        = <Inbox size={28} />,
  title       = 'No data',
  description = 'Nothing to display yet.',
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={`flex flex-col items-center justify-center py-16 text-center ${className ?? ''}`}
    >
      <div
        className="w-14 h-14 flex items-center justify-center rounded-(--adm-radius-xl) mb-4"
        style={{ background: 'var(--adm-bg-subtle)', color: 'var(--adm-fg-muted)' }}
      >
        {icon}
      </div>
      <h3 className="text-sm font-bold mb-1" style={{ color: 'var(--adm-fg)' }}>
        {title}
      </h3>
      <p className="text-xs max-w-xs" style={{ color: 'var(--adm-fg-subtle)' }}>
        {description}
      </p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
