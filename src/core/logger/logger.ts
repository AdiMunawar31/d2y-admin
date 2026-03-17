// ============================================================
// LOGGER — Dev-only console logger
// ============================================================

const isDev = import.meta.env.DEV;

export const logger = {
  log:   (...args: unknown[]) => isDev && console.log('[D2Y Admin]', ...args),
  info:  (...args: unknown[]) => isDev && console.info('[D2Y Admin]', ...args),
  warn:  (...args: unknown[]) => isDev && console.warn('[D2Y Admin]', ...args),
  error: (...args: unknown[]) => console.error('[D2Y Admin]', ...args),
};
