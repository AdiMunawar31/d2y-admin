// ============================================================
// PERMISSION UTILS
// ============================================================

import type { AdminUser } from '@/types';

export function isAdmin(user: AdminUser | null): boolean {
  return user?.role === 'admin';
}

export function canManageContent(user: AdminUser | null): boolean {
  return isAdmin(user);
}

export function canManageUsers(user: AdminUser | null): boolean {
  return isAdmin(user);
}
