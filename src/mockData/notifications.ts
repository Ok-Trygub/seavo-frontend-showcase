import type { AppNotification } from '@/mockData/types/notification';
import { currentLesson, localized } from '@/mockData/courseDetail';
export const notifications: AppNotification[] = [
  {
    id: 'resume',
    kind: 'course',
    title: currentLesson.title,
    body: localized(
      'Продовжте з досліду з двома монетами.',
      'Continue with the two-coin experiment.',
    ),
    date: localized('Сьогодні', 'Today'),
    isRead: false,
  },
  {
    id: 'port-result',
    kind: 'update',
    title: localized('Мова порту · 90%', 'The language of ports · 90%'),
    body: localized(
      'Ви завершили перший блок. Уже доступні чотири уроки про рух судна.',
      'First block complete. Four lessons on ship motion are now available.',
    ),
    date: localized('Учора', 'Yesterday'),
    isRead: true,
  },
];
