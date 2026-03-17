// ============================================================
// REQUEST — Typed request helpers wrapping adminApi
// ============================================================

import { adminApi } from './axiosClient';
import type { ApiResponse, PaginatedResult, PaginationMeta } from '@/types';

/**
 * GET a single resource
 */
export async function getOne<T>(url: string, params?: Record<string, unknown>): Promise<T> {
  const res = await adminApi.get<ApiResponse<T>>(url, params);
  if (!res.success || !res.data) throw new Error(res.error?.message ?? 'Not found');
  return res.data;
}

/**
 * GET a paginated list
 */
export async function getList<T>(
  url: string,
  params?: Record<string, unknown>
): Promise<PaginatedResult<T>> {
  const res = await adminApi.get<ApiResponse<T[]>>(url, params);
  if (!res.success) throw new Error(res.error?.message ?? 'Failed to fetch');
  return {
    items: res.data ?? [],
    meta:  res.meta ?? ({ page: 1, limit: 10, total: 0, pages: 0 } as PaginationMeta),
  };
}

/**
 * POST (create)
 */
export async function create<T>(url: string, data: unknown): Promise<T> {
  const res = await adminApi.post<ApiResponse<T>>(url, data);
  if (!res.success || !res.data) throw new Error(res.error?.message ?? 'Create failed');
  return res.data;
}

/**
 * PATCH (update)
 */
export async function update<T>(url: string, data: unknown): Promise<T> {
  const res = await adminApi.patch<ApiResponse<T>>(url, data);
  if (!res.success || !res.data) throw new Error(res.error?.message ?? 'Update failed');
  return res.data;
}

/**
 * DELETE
 */
export async function remove(url: string): Promise<void> {
  const res = await adminApi.delete<ApiResponse<null>>(url);
  if (!res.success) throw new Error(res.error?.message ?? 'Delete failed');
}
