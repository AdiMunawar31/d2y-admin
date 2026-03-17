// ============================================================
// AUTH GUARD — Redirect unauthenticated users to login
// ============================================================

import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAdminAuth } from './auth.hooks';
import { ADMIN_ROUTES } from '@/configs/routes.config';

export function AdminAuthGuard() {
  const { isAuthenticated, isLoading } = useAdminAuth();
  const location = useLocation();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen"
           style={{ background: 'var(--adm-bg)' }}>
        <span className="w-5 h-5 border-2 border-(--adm-primary) border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to={ADMIN_ROUTES.LOGIN} state={{ from: location }} replace />;
  }

  return <Outlet />;
}
