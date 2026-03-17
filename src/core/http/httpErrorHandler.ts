// ============================================================
// HTTP ERROR HANDLER
// ============================================================
import { isAxiosError } from 'axios';
import type { ApiError } from '@/types';

export function parseApiError(error: unknown): ApiError {
  if (isAxiosError(error)) {
    const data = error.response?.data as { error?: ApiError } | undefined;
    if (data?.error) return data.error;
    return { code: String(error.response?.status ?? 'NETWORK'), message: error.message };
  }
  if (error instanceof Error) return { code: 'CLIENT_ERROR', message: error.message };
  return { code: 'UNKNOWN', message: 'An unexpected error occurred.' };
}

export function isNotFoundError(error: unknown): boolean {
  return isAxiosError(error) && error.response?.status === 404;
}

export function isUnauthorizedError(error: unknown): boolean {
  return isAxiosError(error) && error.response?.status === 401;
}
