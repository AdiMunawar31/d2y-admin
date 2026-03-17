// ============================================================
// AUTH HOOKS
// ============================================================

import { useContext } from 'react';
import { AuthContext } from './auth.context';

export function useAdminAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAdminAuth must be used inside AdminAuthProvider');
  return ctx;
}
