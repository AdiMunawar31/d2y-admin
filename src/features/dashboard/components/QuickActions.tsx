// ============================================================
// QUICK ACTIONS — Dashboard right sidebar panels
// ============================================================

import { useNavigate } from 'react-router-dom';
import { PlusCircle, UploadCloud, BarChart2, Palette } from 'lucide-react';
import { ADMIN_ROUTES } from '@/configs/routes.config';

const ACTIONS = [
  { label: 'New Post',  icon: PlusCircle,  path: ADMIN_ROUTES.BLOG_CREATE  },
  { label: 'Media',     icon: UploadCloud, path: null                       },
  { label: 'Reports',   icon: BarChart2,   path: null                       },
  { label: 'Theme',     icon: Palette,     path: ADMIN_ROUTES.SETTINGS      },
] as const;

export function QuickActions() {
  const navigate = useNavigate();

  return (
    <div className="space-y-4">
      {/* Pro banner */}
      <div
        className="relative overflow-hidden rounded-(--adm-radius-xl) p-6"
        style={{ background: 'var(--adm-primary)' }}
      >
        {/* Decorative blob */}
        <div
          className="absolute -right-4 -top-4 w-24 h-24 rounded-full blur-2xl"
          style={{ background: 'rgba(255,255,255,0.08)' }}
        />
        <h4 className="text-sm font-bold mb-2 relative z-10"
            style={{ color: 'var(--adm-primary-fg)' }}>
          Pro Insights
        </h4>
        <p className="text-xs leading-relaxed mb-5 relative z-10"
           style={{ color: 'rgba(255,255,255,0.6)' }}>
          Detailed analytics and visitor heatmaps — unlock with your plan upgrade.
        </p>
        <button
          className="w-full py-2.5 rounded-(--adm-radius-md) text-xs font-bold transition-opacity hover:opacity-90 relative z-10"
          style={{ background: 'var(--adm-primary-fg)', color: 'var(--adm-primary)' }}
        >
          Upgrade Plan
        </button>
      </div>

      {/* Quick links grid */}
      <div
        className="rounded-(--adm-radius-xl) border p-5"
        style={{ background: 'var(--adm-bg-panel)', borderColor: 'var(--adm-border)', boxShadow: 'var(--adm-shadow-sm)' }}
      >
        <h4 className="text-sm font-bold mb-4" style={{ color: 'var(--adm-fg)' }}>
          Quick Links
        </h4>
        <div className="grid grid-cols-2 gap-2">
          {ACTIONS.map(({ label, icon: Icon, path }) => (
            <button
              key={label}
              onClick={() => path && navigate(path)}
              className="flex flex-col items-center justify-center gap-2 py-4 px-2 rounded-(--adm-radius-lg) transition-colors text-center"
              style={{ background: 'var(--adm-bg-subtle)' }}
              onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--adm-bg-elevated)')}
              onMouseLeave={(e) => (e.currentTarget.style.background = 'var(--adm-bg-subtle)')}
            >
              <Icon size={16} style={{ color: 'var(--adm-fg-muted)' }} />
              <span className="text-[10px] font-bold uppercase tracking-tight"
                    style={{ color: 'var(--adm-fg)' }}>
                {label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
