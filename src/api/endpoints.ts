// ============================================================
// API ENDPOINTS — All admin endpoint paths
// ============================================================

export const ENDPOINTS = {
  // Auth
  AUTH: {
    LOGIN: "/public/auth/login",
    LOGOUT: "/public/auth/logout",
    REFRESH: "/public/auth/refresh",
    ME: "/user/me",
    FORGOT_PASSWORD: "/public/auth/forgot-password",
    RESET_PASSWORD: "/public/auth/reset-password",
  },

  // Dashboard
  DASHBOARD: { OVERVIEW: "/admin/dashboard/overview" },

  // Portfolio
  PORTFOLIO: {
    LIST: "/admin/portfolio/projects",
    DETAIL: (id: string) => `/admin/portfolio/projects/${id}`,
  },

  // Blog
  BLOG: {
    LIST: "/admin/blog/posts",
    DETAIL: (id: string) => `/admin/blog/posts/${id}`,
    CATEGORIES: "/admin/blog/categories",
  },

  // Products
  PRODUCTS: {
    LIST: "/admin/products",
    DETAIL: (id: string) => `/admin/products/${id}`,
  },

  // Categories
  CATEGORIES: {
    LIST: "/admin/categories",
    DETAIL: (id: string) => `/admin/categories/${id}`,
  },

  // Orders
  ORDERS: {
    LIST: "/admin/orders",
    DETAIL: (id: string) => `/admin/orders/${id}`,
    STATUS: (id: string) => `/admin/orders/${id}/status`,
  },

  // Contacts
  CONTACTS: {
    LIST: "/admin/contacts",
    DETAIL: (id: string) => `/admin/contacts/${id}`,
  },

  // Users
  USERS: {
    LIST: "/admin/users",
    DETAIL: (id: string) => `/admin/users/${id}`,
  },

  // CMS
  CMS: {
    ABOUT: "/admin/cms/about",
    HOME: "/admin/cms/home",
  },

  // Media
  MEDIA: {
    UPLOAD: "/admin/media/upload",
    DELETE: "/admin/media",
  },
} as const;
