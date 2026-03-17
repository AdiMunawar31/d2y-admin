import { useCallback } from 'react';
import { useSearchParams as useRRSearchParams } from 'react-router-dom';

export function useAdminSearchParams() {
  const [params, setParams] = useRRSearchParams();

  const get = (key: string) => params.get(key);

  const set = useCallback((updates: Record<string, string | null>) => {
    setParams((prev) => {
      const next = new URLSearchParams(prev);
      Object.entries(updates).forEach(([k, v]) => {
        if (v === null) next.delete(k);
        else next.set(k, v);
      });
      return next;
    });
  }, [setParams]);

  const reset = useCallback(() => setParams(new URLSearchParams()), [setParams]);

  return { get, set, reset, params };
}
