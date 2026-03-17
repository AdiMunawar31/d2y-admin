// ============================================================
// ROUTER — Admin application routes
// ============================================================

import {
  createBrowserRouter,
  RouterProvider,
  Navigate,
} from "react-router-dom";
import { AdminLayout } from "@/layouts/admin/AdminLayout";
import { AdminAuthGuard } from "@/core/auth/auth.guard";
import { ADMIN_ROUTES } from "@/configs/routes.config";

// Pages
import { DashboardPage } from "@/features/dashboard/pages/DashboardPage";
import { PortfolioListPage } from "@/features/portfolio/pages/PortfolioListPage";
import { BlogListPage } from "@/features/blog/pages/BlogListPage";
import { ProductsPage } from "@/features/store/products/pages/ProductsPage";
import { CategoriesPage } from "@/features/categories/pages/CategoriesPage";
import { ContactsPage } from "@/features/contacts/pages/ContactsPage";
import { UsersPage } from "@/features/users/pages/UsersPage";
import { SettingsPage } from "@/features/settings/pages/SettingsPage";
import { HomeContentPage } from "@/features/website-content/home/pages/HomeContentPage";
import { AboutPage } from "@/features/website-content/about/pages/AboutPage";
import { LoginPage } from "@/features/auth/pages/LoginPage";

const router = createBrowserRouter([
  // ─── Public routes ────────────────────────────────────────
  {
    path: ADMIN_ROUTES.LOGIN,
    element: <LoginPage />,
  },

  // ─── Protected routes (wrapped in AdminAuthGuard) ─────────
  {
    element: <AdminAuthGuard />,
    children: [
      {
        element: <AdminLayout />,
        children: [
          // Redirect root → dashboard
          {
            index: true,
            element: <Navigate to={ADMIN_ROUTES.DASHBOARD} replace />,
          },

          { path: ADMIN_ROUTES.DASHBOARD, element: <DashboardPage /> },

          // Website Content
          { path: ADMIN_ROUTES.WEBSITE_HOME, element: <HomeContentPage /> },
          { path: ADMIN_ROUTES.WEBSITE_ABOUT, element: <AboutPage /> },

          // Portfolio
          { path: ADMIN_ROUTES.PORTFOLIO, element: <PortfolioListPage /> },

          // Blog
          { path: ADMIN_ROUTES.BLOG, element: <BlogListPage /> },

          // Store
          { path: ADMIN_ROUTES.PRODUCTS, element: <ProductsPage /> },
          { path: ADMIN_ROUTES.CATEGORIES, element: <CategoriesPage /> },

          // Contacts
          { path: ADMIN_ROUTES.CONTACTS, element: <ContactsPage /> },

          // Users
          { path: ADMIN_ROUTES.USERS, element: <UsersPage /> },

          // Settings
          { path: ADMIN_ROUTES.SETTINGS, element: <SettingsPage /> },
        ],
      },
    ],
  },
]);

export function AdminRouter() {
  return <RouterProvider router={router} />;
}
