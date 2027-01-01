'use client';
import { type FC, useState } from 'react';
import { LuChevronDown, LuX } from 'react-icons/lu';
import { useLocale } from '@/providers/locale-provider';
import type { AppNotification } from '@/mockData/types/notification';
interface NotificationsMenuProps {
  notifications: AppNotification[];
  unreadNotificationCount: number;
  onRead: (notificationId: string) => void;
  onClose: () => void;
}
const NotificationsMenu: FC<NotificationsMenuProps> = ({
  notifications,
  unreadNotificationCount,
  onRead,
  onClose,
}) => {
  const { translate, localize } = useLocale();
  const [expandedNotificationId, setExpandedNotificationId] = useState<string | null>(null);
  const toggleNotificationDetails = (notification: AppNotification) => {
    setExpandedNotificationId(expandedNotificationId === notification.id ? null : notification.id);
    onRead(notification.id);
  };
  return (
    <div className="popover-glass absolute top-[calc(100%+0.75rem)] right-0 z-50 flex h-[50vh] w-[50vw] min-w-80 flex-col rounded-2xl border p-4">
      <div className="flex items-center justify-between gap-3 pb-3">
        <div className="flex items-center gap-2">
          <h2 className="font-heading text-lg font-medium text-foreground">
            {translate('topbar.notifications')}
          </h2>
          {unreadNotificationCount > 0 && (
            <span className="rounded-full bg-accent-soft px-2 py-0.5 text-[11px] font-semibold text-accent">
              {unreadNotificationCount}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label={translate('notifications.close')}
          className="inline-flex cursor-pointer items-center justify-center rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-hover hover:text-foreground"
        >
          <LuX className="size-4" aria-hidden="true" />
        </button>
      </div>

      {notifications.length === 0 ? (
        <p className="flex flex-1 items-center justify-center text-sm text-muted-foreground">
          {translate('notifications.empty')}
        </p>
      ) : (
        <ul className="flex flex-1 flex-col gap-2 overflow-y-auto pr-2 [scrollbar-color:var(--border-strong)_transparent] [scrollbar-width:thin]">
          {notifications.map((notification) => {
            const isNotificationExpanded = expandedNotificationId === notification.id;
            return (
              <li
                key={notification.id}
                className={`rounded-2xl border glass-edge-soft bg-hover p-3.5 ${notification.isRead ? 'glass-volume' : 'glass-volume-dawn'}`}
              >
                <div
                  onClick={() => toggleNotificationDetails(notification)}
                  className="flex cursor-pointer items-start gap-3"
                >
                  <span
                    className={`mt-2 size-2 shrink-0 rounded-full ${notification.isRead ? 'opacity-0' : 'brand-gradient-diagonal'}`}
                    aria-hidden="true"
                  />

                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-foreground">
                      {localize(notification.title)}
                    </p>
                    <p className="mt-1 text-[12px] text-muted-foreground">
                      {localize(notification.date)}
                    </p>
                  </div>

                  <LuChevronDown
                    className={`mt-0.5 size-4 shrink-0 text-muted-foreground transition-transform ${isNotificationExpanded ? 'rotate-180' : ''}`}
                    aria-hidden="true"
                  />
                </div>

                <div
                  className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${isNotificationExpanded ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
                >
                  <div className="overflow-hidden">
                    <p className="mt-3 border-t border-border pt-3 text-[13px] leading-relaxed text-muted-foreground">
                      {localize(notification.body)}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};
export default NotificationsMenu;
