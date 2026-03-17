// ============================================================
// AUTH CONTEXT — Admin authentication state
// ============================================================

import { createContext } from 'react';
import type { AdminUser } from '@/types';

export interface AuthState {
  user:          AdminUser | null;
  accessToken:   string | null;
  isLoading:     boolean;
  isAuthenticated: boolean;
}

export interface AuthContextValue extends AuthState {
  login:  (token: string, user: AdminUser) => void;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextValue | null>(null);
