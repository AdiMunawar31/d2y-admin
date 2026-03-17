// ============================================================
// QUERY CLIENT — Admin React Query config
// ============================================================

import { QueryClient } from '@tanstack/react-query';
import { APP_CONFIG } from '@/configs/app.config';

export const adminQueryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime:            APP_CONFIG.queryClient.staleTime,
      gcTime:               APP_CONFIG.queryClient.gcTime,
      retry:                1,
      refetchOnWindowFocus: true,   // admin wants fresh data
      refetchOnReconnect:   true,
    },
    mutations: {
      retry: false,
    },
  },
});

// ─── Query key factory ────────────────────────────────────
export const adminKeys = {
  dashboard: ['admin', 'dashboard'] as const,

  portfolio: {
    all:    ['admin', 'portfolio'] as const,
    list:   (p?: Record<string, unknown>) => ['admin', 'portfolio', 'list', p ?? {}] as const,
    detail: (id: string) => ['admin', 'portfolio', 'detail', id] as const,
  },

  blog: {
    all:    ['admin', 'blog'] as const,
    list:   (p?: Record<string, unknown>) => ['admin', 'blog', 'list', p ?? {}] as const,
    detail: (id: string) => ['admin', 'blog', 'detail', id] as const,
  },

  products: {
    all:    ['admin', 'products'] as const,
    list:   (p?: Record<string, unknown>) => ['admin', 'products', 'list', p ?? {}] as const,
    detail: (id: string) => ['admin', 'products', 'detail', id] as const,
  },

  orders: {
    all:    ['admin', 'orders'] as const,
    list:   (p?: Record<string, unknown>) => ['admin', 'orders', 'list', p ?? {}] as const,
    detail: (id: string) => ['admin', 'orders', 'detail', id] as const,
  },

  contacts: {
    all:    ['admin', 'contacts'] as const,
    list:   (p?: Record<string, unknown>) => ['admin', 'contacts', 'list', p ?? {}] as const,
  },

  users: {
    all:    ['admin', 'users'] as const,
    list:   (p?: Record<string, unknown>) => ['admin', 'users', 'list', p ?? {}] as const,
  },

  categories: {
    all:  ['admin', 'categories'] as const,
    list: (p?: Record<string, unknown>) => ['admin', 'categories', 'list', p ?? {}] as const,
  },

  cms: {
    about: ['admin', 'cms', 'about'] as const,
    home:  ['admin', 'cms', 'home'] as const,
  },
} as const;
