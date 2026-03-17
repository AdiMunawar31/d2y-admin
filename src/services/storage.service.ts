// ============================================================
// STORAGE SERVICE — Abstraction over localStorage / session
// ============================================================

import { localStore }   from '@/utils/storage/localStorage';
import { sessionStore } from '@/utils/storage/sessionStorage';
import { STORAGE_KEYS } from '@/constants';

export const storageService = {
  getToken: ()            => sessionStore.get<string>(STORAGE_KEYS.ACCESS_TOKEN),
  setToken: (t: string)  => sessionStore.set(STORAGE_KEYS.ACCESS_TOKEN, t),
  clearToken: ()          => sessionStore.remove(STORAGE_KEYS.ACCESS_TOKEN),

  getTheme: ()            => localStore.get<string>(STORAGE_KEYS.THEME),
  setTheme: (t: string)  => localStore.set(STORAGE_KEYS.THEME, t),

  clearAll: () => {
    sessionStore.remove(STORAGE_KEYS.ACCESS_TOKEN);
    sessionStore.remove('d2y_adm_user');
  },
};
