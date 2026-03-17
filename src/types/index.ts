// ============================================================
// D2Y ADMIN — Shared Types (D2Y UI compatible)
// ============================================================
import type { ReactNode } from 'react';

export type SizeVariant   = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type StatusType    = 'active' | 'inactive' | 'pending' | 'suspended' | 'error' | 'shipped' | 'delivered' | 'cancelled';
export type RoleType      = 'super_admin' | 'admin' | 'editor' | 'developer' | 'viewer';
export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive' | 'link';
export type InputVariant  = 'default' | 'filled' | 'flushed';
export type BadgeVariant  = 'default' | 'outline' | 'soft';
export type ChipVariant   = 'filled' | 'outline' | 'soft';

export interface BaseProps { className?: string; children?: ReactNode; }

export interface SelectOption {
  label: string; value: string | number; disabled?: boolean;
}

// ─── Table (D2YTable compatible) ─────────────────────────
export interface TableColumn<T = Record<string, unknown>> {
  key: string; label: string; sortable?: boolean; filterable?: boolean;
  width?: string | number; minWidth?: string | number;
  align?: 'left' | 'center' | 'right';
  render?: (value: unknown, row: T, index: number) => ReactNode;
  filterOptions?: SelectOption[];
}
export interface TableSortState  { key: string; direction: 'asc' | 'desc'; }
export interface PaginationState { page: number; pageSize: number; total: number; }

// ─── Toast (D2YToast compatible) ─────────────────────────
export type ToastType = 'success' | 'error' | 'warning' | 'info' | 'default';
export interface ToastItem {
  id: string; type: ToastType; title?: string; message: string;
  duration?: number;
  action?: { label: string; onClick: () => void; };
}

// ─── API ──────────────────────────────────────────────────
export interface ApiError  { code: string; message: string; fields?: Record<string, string>; }
export interface ApiResponse<T = unknown> { success: boolean; data: T | null; error: ApiError | null; meta: PaginationMeta | null; }
export interface PaginationMeta  { page: number; limit: number; total: number; pages: number; }
export interface PaginatedResult<T> { items: T[]; meta: PaginationMeta; }
export type SortDir = 'asc' | 'desc';
export interface TableFilters { page?: number; limit?: number; q?: string; sort?: string; dir?: SortDir; status?: string; [key: string]: unknown; }

// ─── Domain ───────────────────────────────────────────────
export interface AdminUser {
  id: string; email: string; fullName: string; avatar: string | null;
  role: 'admin' | 'customer'; active: boolean; createdAt: string; updatedAt: string;
}
export interface ImageObject { src: string; alt: string; }
