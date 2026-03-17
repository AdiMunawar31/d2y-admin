// ============================================================
// LOGGER MIDDLEWARE — Redux action logger (dev only)
// ============================================================

import type { Middleware } from '@reduxjs/toolkit';

export const loggerMiddleware: Middleware = () => (next) => (action) => {
  if (import.meta.env.DEV) {
    console.groupCollapsed('[Redux]', (action as { type: string }).type);
    console.log('Action:', action);
    console.groupEnd();
  }
  return next(action);
};
