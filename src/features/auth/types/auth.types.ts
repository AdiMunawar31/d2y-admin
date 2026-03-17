// ============================================================
// AUTH TYPES
// ============================================================
export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  expiresIn: string;
}

export interface LoginResponse {
  user: import("@/types").AdminUser;
  tokens: AuthTokens;
}
