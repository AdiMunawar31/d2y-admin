// ============================================================
// API CONFIG
// ============================================================
import { ENV } from './env.config';

export const API_CONFIG = {
  baseUrl:    ENV.API_URL,
  adminUrl:   ENV.ADMIN_API_URL,
  timeout:    15_000,
  retries:    1,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
} as const;
