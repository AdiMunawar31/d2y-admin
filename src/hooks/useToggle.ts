import { useState, useCallback } from 'react';

export function useToggle(initial = false): [boolean, () => void, (v: boolean) => void] {
  const [state, setState] = useState(initial);
  const toggle  = useCallback(() => setState((p) => !p), []);
  const setVal  = useCallback((v: boolean) => setState(v), []);
  return [state, toggle, setVal];
}
