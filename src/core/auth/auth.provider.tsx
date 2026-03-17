// ============================================================
// AUTH PROVIDER — Admin session management
// ============================================================

import { useState, useEffect, type ReactNode } from 'react';
import { AuthContext, type AuthContextValue } from './auth.context';
import { STORAGE_KEYS } from '@/constants';
import type { AdminUser } from '@/types';

export function AdminAuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser]               = useState<AdminUser | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [isLoading, setIsLoading]     = useState(true);

  // Hydrate from sessionStorage on mount
  useEffect(() => {
    try {
      const token = sessionStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN);
      const userRaw = sessionStorage.getItem('d2y_adm_user');
      if (token && userRaw) {
        setAccessToken(token);
        setUser(JSON.parse(userRaw) as AdminUser);
      }
    } catch {}
    setIsLoading(false);

    // Listen for global auth expiry
    const handler = () => { setUser(null); setAccessToken(null); };
    window.addEventListener('d2y:admin:auth:expired', handler);
    return () => window.removeEventListener('d2y:admin:auth:expired', handler);
  }, []);

  const login = (token: string, userData: AdminUser) => {
    setAccessToken(token);
    setUser(userData);
    try {
      sessionStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, token);
      sessionStorage.setItem('d2y_adm_user', JSON.stringify(userData));
    } catch {}
  };

  const logout = () => {
    setUser(null);
    setAccessToken(null);
    try {
      sessionStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN);
      sessionStorage.removeItem('d2y_adm_user');
    } catch {}
  };

  const value: AuthContextValue = {
    user,
    accessToken,
    isLoading,
    isAuthenticated: !!accessToken && !!user,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
