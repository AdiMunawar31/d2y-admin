// ============================================================
// AUTH HOOKS
// ============================================================
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { authService } from "../services/auth.service";
import { useAdminAuth } from "@/core/auth/auth.hooks";
import { ADMIN_ROUTES } from "@/configs/routes.config";
import type { LoginCredentials } from "../types/auth.types";

export function useLogin() {
  const { login } = useAdminAuth();
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const submit = async (creds: LoginCredentials) => {
    setError(null);
    setLoading(true);
    try {
      const res = await authService.login(creds);

      login(res.tokens.accessToken, res.user);
      navigate(ADMIN_ROUTES.DASHBOARD, { replace: true });
    } catch {
      setError("Invalid email or password. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return { submit, error, loading };
}
