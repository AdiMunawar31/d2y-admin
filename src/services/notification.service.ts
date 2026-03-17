// ============================================================
// NOTIFICATION SERVICE — Wraps Redux notification slice
// ============================================================

import { adminStore } from '@/store';
import { addNotification, type NotificationType } from '@/store/slices/notification.slice';

export const notificationService = {
  show(type: NotificationType, message: string, title?: string): void {
    adminStore.dispatch(addNotification({ type, message, title }));
  },
  success: (message: string, title?: string) =>
    notificationService.show('success', message, title),
  error: (message: string, title?: string) =>
    notificationService.show('error', message, title),
  warning: (message: string, title?: string) =>
    notificationService.show('warning', message, title),
  info: (message: string, title?: string) =>
    notificationService.show('info', message, title),
};
