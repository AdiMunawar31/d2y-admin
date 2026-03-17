// ============================================================
// ROLE GUARD — Restrict access by role
// ============================================================

import { Navigate } from 'react-router-dom';
import { useAdminAuth } from '@/core/auth/auth.hooks';
import { ADMIN_ROUTES } from '@/configs/routes.config';
import type { ReactNode } from 'react';

interface RoleGuardProps {
  children:  ReactNode;
  fallback?: ReactNode;
}

export function AdminRoleGuard({ children, fallback }: RoleGuardProps) {
  const { user } = useAdminAuth();

  console.log("user : ", user);
  if (user?.role !== 'admin') {
    return fallback ? <>{fallback}</> : <Navigate to={ADMIN_ROUTES.DASHBOARD} replace />;
  }
  return <>{children}</>;
}
