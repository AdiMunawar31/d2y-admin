// ============================================================
// MENU CONFIG — Sidebar navigation definition
// ============================================================

export interface MenuItem {
  key:      string;
  label:    string;
  icon:     string;           // lucide icon name
  path?:    string;
  children?: MenuItem[];
  badge?:   number | string;
}

export const ADMIN_MENU: MenuItem[] = [
  {
    key:   'dashboard',
    label: 'Dashboard',
    icon:  'LayoutDashboard',
    path:  '/dashboard',
  },
  {
    key:   'website-content',
    label: 'Website Content',
    icon:  'Globe',
    children: [
      { key: 'website-home',  label: 'Home',  icon: 'Home',  path: '/website/home'  },
      { key: 'website-about', label: 'About', icon: 'User',  path: '/website/about' },
    ],
  },
  {
    key:   'portfolio',
    label: 'Portfolio',
    icon:  'Briefcase',
    path:  '/portfolio',
  },
  {
    key:   'blog',
    label: 'Blog',
    icon:  'FileText',
    path:  '/blog',
  },
  {
    key:   'store',
    label: 'Store',
    icon:  'ShoppingBag',
    children: [
      { key: 'store-products',  label: 'Products',  icon: 'Package',   path: '/products'  },
      { key: 'store-categories',label: 'Categories', icon: 'Tag',       path: '/categories'},
      { key: 'store-orders',    label: 'Orders',    icon: 'Receipt',   path: '/orders'    },
    ],
  },
  {
    key:   'contacts',
    label: 'Contacts',
    icon:  'Inbox',
    path:  '/contacts',
    badge: 3,
  },
  {
    key:   'users',
    label: 'Users',
    icon:  'Users',
    path:  '/users',
  },
  {
    key:   'settings',
    label: 'Settings',
    icon:  'Settings',
    path:  '/settings',
  },
];
