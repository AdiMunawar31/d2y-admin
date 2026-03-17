// ============================================================
// DATE CONFIG
// ============================================================

export const DATE_CONFIG = {
  locale:         'en-US',
  timezone:       'Asia/Jakarta',
  formatShort:    { year: 'numeric', month: 'short', day: 'numeric' } as Intl.DateTimeFormatOptions,
  formatFull:     { year: 'numeric', month: 'long', day: 'numeric' } as Intl.DateTimeFormatOptions,
  formatDatetime: { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' } as Intl.DateTimeFormatOptions,
} as const;
