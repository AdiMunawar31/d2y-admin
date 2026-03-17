// ============================================================
// ACTIVITY TABLE — Recent activity feed on dashboard
// ============================================================

import { STATUS_COLORS, type StatusKey } from '@/constants';
import { cn } from '@/utils';
import { DashboardActivity } from '../types/dashboard.types';
import { BookDashed } from 'lucide-react';

interface ActivityTableProps {
  activities: DashboardActivity[]
  onViewAll?: () => void
}


function StatusBadge({ status }: { status: StatusKey }) {
  const colors = STATUS_COLORS[status] ?? STATUS_COLORS.updated;
  return (
    <span
      className={cn(
        'inline-flex items-center px-2 py-0.5 rounded-(--adm-radius-sm) text-[10px] font-bold uppercase tracking-wide',
        colors.bg,
        colors.text,
      )}
    >
      {status}
    </span>
  );
}


export function ActivityTable({activities, onViewAll }: ActivityTableProps) {
  return (
    <div
      className="rounded-(--adm-radius-xl) border overflow-hidden"
      style={{ background: 'var(--adm-bg-panel)', borderColor: 'var(--adm-border)', boxShadow: 'var(--adm-shadow-sm)' }}
    >
      {/* Header */}
      <div
        className="flex items-center justify-between px-6 py-4 border-b"
        style={{ borderColor: 'var(--adm-border)' }}
      >
        <h3 className="text-sm font-bold" style={{ color: 'var(--adm-fg)' }}>
          Recent Activities
        </h3>
        {onViewAll && (
          <button
            onClick={onViewAll}
            className="text-xs font-semibold transition-colors"
            style={{ color: 'var(--adm-fg-subtle)' }}
            onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--adm-fg)')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--adm-fg-subtle)')}
          >
            View All
          </button>
        )}
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr style={{ background: 'var(--adm-bg-subtle)' }}>
              {['Activity', 'Category', 'Date', 'Status'].map((h, i) => (
                <th
                  key={h}
                  className={cn(
                    'px-6 py-3 text-[10px] font-bold uppercase tracking-widest',
                    i === 3 && 'text-right',
                  )}
                  style={{ color: 'var(--adm-fg-subtle)' }}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="stagger-children">
            {activities.map((item) => {
              // const Icon = item.icon;
              return (
                <tr
                  key={item.id}
                  className="adm-tr-hover border-t animate-fade-in"
                  style={{ borderColor: 'var(--adm-border)' }}
                >
                  {/* Activity */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-8 h-8 flex items-center justify-center rounded-(--adm-radius-md) flex-shrink-0"
                        style={{ background: 'var(--adm-bg-subtle)', color: 'var(--adm-fg-muted)' }}
                      >
                        <BookDashed size={14} />
                      </div>
                      <span className="text-sm font-medium" style={{ color: 'var(--adm-fg)' }}>
                        {item.title}
                      </span>
                    </div>
                  </td>
                  {/* Category */}
                  <td className="px-6 py-4 text-sm" style={{ color: 'var(--adm-fg-muted)' }}>
                    {item.category}
                  </td>
                  {/* Date */}
                  <td className="px-6 py-4 text-sm" style={{ color: 'var(--adm-fg-muted)' }}>
                    {item.date}
                  </td>
                  {/* Status */}
                  <td className="px-6 py-4 text-right">
                    <StatusBadge status={item.status} />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
