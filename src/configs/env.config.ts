// ============================================================
// ENV CONFIG
// ============================================================
export const ENV = {
  API_URL:       import.meta.env.VITE_API_URL       ?? 'https://api.d2ystudio.com/v1',
  ADMIN_API_URL: import.meta.env.VITE_ADMIN_API_URL ?? 'https://api.d2ystudio.com/v1/admin',
  ENV:           import.meta.env.VITE_ENV            ?? 'development',
  IS_DEV:        import.meta.env.DEV,
  IS_PROD:       import.meta.env.PROD,
} as const;
