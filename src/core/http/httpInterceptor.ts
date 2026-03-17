// ============================================================
// HTTP INTERCEPTOR — Global request/response handling notes
// The actual interceptors are set up in @/api/axiosClient.ts.
// This file documents their behaviour.
// ============================================================

/**
 * REQUEST interceptor (axiosClient.ts):
 *   - Attaches Authorization: Bearer <token> from sessionStorage
 *
 * RESPONSE interceptor (axiosClient.ts):
 *   - 401 → dispatches window event d2y:admin:auth:expired
 *     → main.tsx listener redirects to /login
 */
export const HTTP_INTERCEPTOR_NOTES = {
  requestAddsToken: true,
  responseHandles401: true,
  authExpiredEvent: 'd2y:admin:auth:expired',
} as const;
