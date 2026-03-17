// ============================================================
// NOTIFICATION SLICE — toast/alert queue
// ============================================================

import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export type NotificationType = 'success' | 'error' | 'warning' | 'info';

export interface Notification {
  id:      string;
  type:    NotificationType;
  title?:  string;
  message: string;
}

interface NotificationState {
  items: Notification[];
}

const initialState: NotificationState = { items: [] };

const notificationSlice = createSlice({
  name: 'notification',
  initialState,
  reducers: {
    addNotification: (state, action: PayloadAction<Omit<Notification, 'id'>>) => {
      state.items.push({ ...action.payload, id: Date.now().toString() });
    },
    removeNotification: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((n) => n.id !== action.payload);
    },
    clearNotifications: (state) => {
      state.items = [];
    },
  },
});

export const { addNotification, removeNotification, clearNotifications } = notificationSlice.actions;
export const notificationReducer = notificationSlice.reducer;
