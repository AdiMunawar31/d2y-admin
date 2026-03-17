// ============================================================
// D2Y ADMIN — Main entry point
// ============================================================

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { QueryClientProvider } from "@tanstack/react-query";
import { AdminThemeProvider } from "@/core/theme/theme.provider";
import { AdminAuthProvider } from "@/core/auth/auth.provider";
import { AdminRouter } from "@/routes";
import { adminStore } from "@/store";
import { adminQueryClient } from "@/api/queryClient";
import "@/styles/globals.css";

// Listen for global auth expiry → redirect
window.addEventListener("d2y:admin:auth:expired", () => {
  window.location.href = "/login";
});

const rootElement = document.getElementById("root");
if (!rootElement) throw new Error("Root element not found");

createRoot(rootElement).render(
  <StrictMode>
    <QueryClientProvider client={adminQueryClient}>
      <Provider store={adminStore}>
        <AdminThemeProvider defaultTheme="light">
          <AdminAuthProvider>
            <AdminRouter />
          </AdminAuthProvider>
        </AdminThemeProvider>
      </Provider>
    </QueryClientProvider>
  </StrictMode>
);
