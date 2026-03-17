// ============================================================
// STORAGE CONFIG
// ============================================================
export const STORAGE_CONFIG = {
  keys: {
    ACCESS_TOKEN: 'd2y_adm_token',
    USER:         'd2y_adm_user',
    THEME:        'd2y_adm_theme',
    SIDEBAR_OPEN: 'd2y_adm_sidebar',
  },
  strategy: {
    token: 'session' as const,   // sessionStorage — never persist token
    theme: 'local'  as const,    // localStorage
  },
} as const;
