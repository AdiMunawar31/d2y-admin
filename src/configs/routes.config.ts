// ============================================================
// ROUTES CONFIG — Admin route definitions
// ============================================================

export const ADMIN_ROUTES = {
  // Auth
  LOGIN:           '/login',
  FORGOT_PASSWORD: '/forgot-password',

  // Dashboard
  DASHBOARD: '/dashboard',

  // Website Content
  WEBSITE_HOME:  '/website/home',
  WEBSITE_ABOUT: '/website/about',

  // Portfolio
  PORTFOLIO:        '/portfolio',
  PORTFOLIO_CREATE: '/portfolio/create',
  PORTFOLIO_EDIT:   '/portfolio/:id/edit',

  // Blog
  BLOG:        '/blog',
  BLOG_CREATE: '/blog/create',
  BLOG_EDIT:   '/blog/:id/edit',

  // Store
  PRODUCTS:        '/products',
  PRODUCT_CREATE:  '/products/create',
  PRODUCT_EDIT:    '/products/:id/edit',
  CATEGORIES:      '/categories',
  ORDERS:          '/orders',
  ORDER_DETAIL:    '/orders/:id',

  // Contacts
  CONTACTS:        '/contacts',
  CONTACT_DETAIL:  '/contacts/:id',

  // Users
  USERS:       '/users',
  USER_DETAIL: '/users/:id',

  // Settings
  SETTINGS: '/settings',

  // Catch-all
  NOT_FOUND: '*',
} as const;
