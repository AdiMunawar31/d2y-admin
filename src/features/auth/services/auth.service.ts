// ============================================================
// AUTH SERVICE
// ============================================================
import { adminApi } from "@/api/axiosClient";
import { ENDPOINTS } from "@/api/endpoints";
import type { LoginCredentials, LoginResponse } from "../types/auth.types";
import type { AdminUser } from "@/types";

export const authService = {
  async login(creds: LoginCredentials): Promise<LoginResponse> {
    return adminApi.post<LoginResponse>(ENDPOINTS.AUTH.LOGIN, creds);
  },
  async logout(): Promise<void> {
    await adminApi.post(ENDPOINTS.AUTH.LOGOUT);
  },
  async me(): Promise<AdminUser> {
    return adminApi.get<AdminUser>(ENDPOINTS.AUTH.ME);
  },
  async refreshToken(): Promise<{ accessToken: string }> {
    return adminApi.post<{ accessToken: string }>(ENDPOINTS.AUTH.REFRESH);
  },
  async forgotPassword(email: string): Promise<void> {
    await adminApi.post(ENDPOINTS.AUTH.FORGOT_PASSWORD, { email });
  },
};
