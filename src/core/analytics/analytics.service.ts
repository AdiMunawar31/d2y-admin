// ============================================================
// ANALYTICS SERVICE — Stub for future integration
// ============================================================
export const analyticsService = {
  /** Track a page view */
  pageView(path: string): void {
    if (import.meta.env.DEV) console.log('[Analytics] pageView:', path);
  },
  /** Track a custom event */
  event(name: string, payload?: Record<string, unknown>): void {
    if (import.meta.env.DEV) console.log('[Analytics] event:', name, payload);
  },
};
