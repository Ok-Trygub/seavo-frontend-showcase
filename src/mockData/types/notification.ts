import type { LocalizedText } from '@/mockData/types/course';
export type NotificationKind = 'update' | 'course' | 'event' | 'message';
export interface AppNotification {
  id: string;
  kind: NotificationKind;
  title: LocalizedText;
  body: LocalizedText;
  date: LocalizedText;
  isRead: boolean;
}
