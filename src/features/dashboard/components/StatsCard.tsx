// ============================================================
// STATS CARD — Dashboard metric tile
// ============================================================

import type { ReactNode } from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { cn } from '@/utils';

interface StatsCardProps {
  label:      string;
  value:      string | number;
  icon:       ReactNode;
  trend?:     number;       // percentage, positive = up
  trendLabel?: string;
  className?: string;
}

export function StatsCard({ label, value, icon, trend, trendLabel, className }: StatsCardProps) {
  const isUp   = trend !== undefined && trend > 0;
  const isDown = trend !== undefined && trend < 0;

  return (
    <div
      className={cn(
        'p-6 rounded-(--adm-radius-xl) border animate-fade-in',
        className,
      )}
      style={{
        background:   'var(--adm-bg-panel)',
        borderColor:  'var(--adm-border)',
        boxShadow:    'var(--adm-shadow-sm)',
      }}
    >
      {/* Icon row */}
      <div className="flex items-center justify-between mb-4">
        <div
          className="w-10 h-10 flex items-center justify-center rounded-(--adm-radius-md)"
          style={{ background: 'var(--adm-bg-subtle)', color: 'var(--adm-fg)' }}
        >
          {icon}
        </div>

        {trend !== undefined && (
          <div className={cn(
            'flex items-center gap-1 text-xs font-bold',
            isUp && 'text-(--adm-success-fg)',
            isDown && 'text-(--adm-danger-fg)',
            !isUp && !isDown && 'text-(--adm-fg-subtle)',
          )}>
            {isUp   && <TrendingUp  size={12} />}
            {isDown && <TrendingDown size={12} />}
            {!isUp && !isDown && <Minus size={12} />}
            <span>{trendLabel ?? (trend > 0 ? `+${trend}%` : trend === 0 ? 'Stable' : `${trend}%`)}</span>
          </div>
        )}
      </div>

      {/* Value */}
      <div>
        <p
          className="text-xs font-semibold uppercase tracking-widest mb-1"
          style={{ color: 'var(--adm-fg-subtle)' }}
        >
          {label}
        </p>
        <h3
          className="text-2xl font-black tracking-tight"
          style={{ color: 'var(--adm-fg)' }}
        >
          {value}
        </h3>
      </div>
    </div>
  );
}
