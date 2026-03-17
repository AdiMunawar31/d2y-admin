// ============================================================
// AUTH SLICE — Admin user state
// ============================================================
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { AdminUser } from '@/types';

interface AuthState {
  user:        AdminUser | null;
  accessToken: string | null;
  isLoading:   boolean;
}

const initialState: AuthState = {
  user:        null,
  accessToken: null,
  isLoading:   false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (state, action: PayloadAction<{ user: AdminUser; token: string }>) => {
      state.user        = action.payload.user;
      state.accessToken = action.payload.token;
      state.isLoading   = false;
    },
    clearCredentials: (state) => {
      state.user        = null;
      state.accessToken = null;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
  },
});

export const { setCredentials, clearCredentials, setLoading } = authSlice.actions;
export const authReducer = authSlice.reducer;
