import { useState, useCallback } from 'react';
import { localStore } from '@/utils/storage/localStorage';

export function useLocalStorage<T>(key: string, initial: T): [T, (v: T) => void, () => void] {
  const [value, setValue] = useState<T>(() => localStore.get<T>(key) ?? initial);
  const set = useCallback((v: T) => { setValue(v); localStore.set(key, v); }, [key]);
  const remove = useCallback(() => { setValue(initial); localStore.remove(key); }, [key, initial]);
  return [value, set, remove];
}
