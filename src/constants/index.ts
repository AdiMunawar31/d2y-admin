// ============================================================
// D2Y ADMIN — Constants
// ============================================================

export const APP_NAME    = 'D2Y Admin';
export const APP_VERSION = '1.0.0';

// ─── API ──────────────────────────────────────────────────
export const API_BASE_URL    = import.meta.env.VITE_API_URL     ?? 'https://api.d2ystudio.com/v1';
export const ADMIN_API_URL   = import.meta.env.VITE_ADMIN_API_URL ?? 'https://api.d2ystudio.com/v1/admin';

// ─── Pagination ───────────────────────────────────────────
export const DEFAULT_PAGE_SIZE = 10;
export const PAGE_SIZE_OPTIONS = [10, 25, 50, 100] as const;

// ─── Status labels & colors ───────────────────────────────
export const STATUS_COLORS = {
  published: { bg: 'bg-(--adm-success-bg)',  text: 'text-(--adm-success-fg)',  dot: 'bg-(--adm-success)'  },
  draft:     { bg: 'bg-(--adm-bg-elevated)',  text: 'text-(--adm-fg-muted)',    dot: 'bg-(--adm-fg-muted)'  },
  pending:   { bg: 'bg-(--adm-warning-bg)',   text: 'text-(--adm-warning-fg)',  dot: 'bg-(--adm-warning)'  },
  processing:{ bg: 'bg-(--adm-warning-bg)',   text: 'text-(--adm-warning-fg)',  dot: 'bg-(--adm-warning)'  },
  shipped:   { bg: 'bg-(--adm-info-bg)',      text: 'text-(--adm-info-fg)',     dot: 'bg-(--adm-info)'     },
  delivered: { bg: 'bg-(--adm-success-bg)',   text: 'text-(--adm-success-fg)',  dot: 'bg-(--adm-success)'  },
  cancelled: { bg: 'bg-(--adm-danger-bg)',    text: 'text-(--adm-danger-fg)',   dot: 'bg-(--adm-danger)'   },
  active:    { bg: 'bg-(--adm-success-bg)',   text: 'text-(--adm-success-fg)',  dot: 'bg-(--adm-success)'  },
  inactive:  { bg: 'bg-(--adm-bg-elevated)',  text: 'text-(--adm-fg-muted)',    dot: 'bg-(--adm-fg-muted)'  },
  updated:   { bg: 'bg-(--adm-bg-elevated)',  text: 'text-(--adm-fg-muted)',    dot: 'bg-(--adm-fg-muted)'  },
  success:   { bg: 'bg-(--adm-success-bg)',   text: 'text-(--adm-success-fg)',  dot: 'bg-(--adm-success)'  },
} as const;

export type StatusKey = keyof typeof STATUS_COLORS;

// ─── Date formats ─────────────────────────────────────────
export const DATE_FORMAT_SHORT  = 'MMM DD, YYYY';
export const DATE_FORMAT_FULL   = 'MMMM DD, YYYY';
export const DATETIME_FORMAT    = 'MMM DD, YYYY HH:mm';

// ─── Storage keys ─────────────────────────────────────────
export const STORAGE_KEYS = {
  ACCESS_TOKEN:  'd2y_adm_token',
  THEME:         'd2y_adm_theme',
  SIDEBAR_OPEN:  'd2y_adm_sidebar',
} as const;

// ─── Roles ────────────────────────────────────────────────
export const ROLES = {
  ADMIN:    'admin',
  CUSTOMER: 'customer',
} as const;
