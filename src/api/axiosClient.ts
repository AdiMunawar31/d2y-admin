// ============================================================
// ADMIN AXIOS CLIENT
// Separate from the public app — admin-only API access
// ============================================================

import axios, {
  type AxiosInstance,
  type InternalAxiosRequestConfig,
  isAxiosError,
} from "axios";
import { APP_CONFIG } from "@/configs/app.config";
import { STORAGE_KEYS } from "@/constants";

function getToken(): string | null {
  try {
    return sessionStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN);
  } catch {
    return null;
  }
}

export const adminAxios: AxiosInstance = axios.create({
  baseURL: APP_CONFIG.api.adminUrl,
  timeout: APP_CONFIG.api.timeout,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

// ─── Request interceptor ──────────────────────────────────
adminAxios.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = getToken();
    if (token && config.headers) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }
    return config;
  },
  (err) => Promise.reject(err)
);

// ─── Response interceptor ─────────────────────────────────
adminAxios.interceptors.response.use(
  (res) => res.data,
  async (error) => {
    if (isAxiosError(error) && error.response?.status === 401) {
      window.dispatchEvent(new CustomEvent("d2y:admin:auth:expired"));
    }
    return Promise.reject(error);
  }
);

// ─── Typed helpers ────────────────────────────────────────
export const adminApi = {
  get: <T>(url: string, params?: Record<string, unknown>) =>
    adminAxios.get<T>(url, { params }).then((r) => r.data),
  post: <T>(url: string, data?: unknown) =>
    adminAxios.post<T>(url, data).then((r) => r.data),
  patch: <T>(url: string, data?: unknown) =>
    adminAxios.patch<T>(url, data).then((r) => r.data),
  put: <T>(url: string, data?: unknown) =>
    adminAxios.put<T>(url, data).then((r) => r.data),
  delete: <T>(url: string) => adminAxios.delete<T>(url).then((r) => r.data),
};
