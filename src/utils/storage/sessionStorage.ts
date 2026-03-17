// ============================================================
// SESSION STORAGE UTIL
// ============================================================

export const sessionStore = {
  get<T>(key: string): T | null {
    try {
      const v = sessionStorage.getItem(key);
      return v ? (JSON.parse(v) as T) : null;
    } catch { return null; }
  },
  set(key: string, value: unknown): void {
    try { sessionStorage.setItem(key, JSON.stringify(value)); } catch {}
  },
  remove(key: string): void {
    try { sessionStorage.removeItem(key); } catch {}
  },
};
