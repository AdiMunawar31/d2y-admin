// ============================================================
// ADMIN REDUX STORE
// ============================================================
import { configureStore } from '@reduxjs/toolkit';
import { useDispatch, useSelector } from 'react-redux';
import { authReducer }         from './slices/auth.slice';
import { uiReducer }           from './slices/ui.slice';
import { notificationReducer } from './slices/notification.slice';
import { loggerMiddleware }    from './middleware/logger.middleware';

export const adminStore = configureStore({
  reducer: {
    auth:         authReducer,
    ui:           uiReducer,
    notification: notificationReducer,
  },
  middleware: (getDefault) =>
    import.meta.env.DEV
      ? getDefault().concat(loggerMiddleware)
      : getDefault(),
});

export type AdminRootState   = ReturnType<typeof adminStore.getState>;
export type AdminAppDispatch = typeof adminStore.dispatch;

export const useAdminDispatch = () => useDispatch<AdminAppDispatch>();
export const useAdminSelector = <T>(sel: (s: AdminRootState) => T) => useSelector(sel);
