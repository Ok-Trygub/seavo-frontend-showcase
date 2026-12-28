'use client';
import { FC, useState } from 'react';
import { LuBell } from 'react-icons/lu';
import { useLocale } from '@/providers/locale-provider';
import { student } from '@/mockData/dashboard';
import { notifications } from '@/mockData/notifications';
import PlatformLogo from '@/features/cabinetNavigation/CabinetHeader/PlatformLogo/PlatformLogo';
import NotificationsMenu from '@/features/cabinetNavigation/CabinetHeader/NotificationsMenu/NotificationsMenu';
import ThemeToggle from '@/features/cabinetNavigation/CabinetHeader/ThemeToggle/ThemeToggle';
import UserMenu from '@/features/cabinetNavigation/CabinetHeader/UserMenu/UserMenu';
const CabinetHeader: FC = () => {
  const { translate } = useLocale();
  const [notificationList, setNotificationList] = useState(notifications);
  const [isNotificationsMenuOpen, setIsNotificationsMenuOpen] = useState(false);
  const unreadNotificationCount = notificationList.filter(
    (notification) => !notification.isRead,
  ).length;
  return (
    <header
      data-header
      className="fixed inset-x-0 top-0 z-50 flex h-16 items-center justify-between gap-3 bg-header px-5 bg-(image:--header-surface-gradient) shadow-(--header-shadow)"
    >
      <PlatformLogo showFullLogo />
      <div className="flex items-center gap-3">
        <div className="relative">
          <button
            type="button"
            onClick={() => setIsNotificationsMenuOpen((isOpen) => !isOpen)}
            aria-expanded={isNotificationsMenuOpen}
            aria-label={translate('topbar.notifications')}
            className="relative inline-flex cursor-pointer items-center justify-center rounded-lg p-2 text-muted-foreground transition-colors hover:bg-hover hover:text-foreground"
          >
            <LuBell className="size-5" aria-hidden="true" />
            {unreadNotificationCount > 0 && (
              <span className="brand-gradient absolute top-0.5 right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[10px] font-semibold text-on-gradient ring-2 ring-(--header-background)">
                {unreadNotificationCount > 9 ? '9+' : unreadNotificationCount}
              </span>
            )}
          </button>

          {isNotificationsMenuOpen && (
            <NotificationsMenu
              notifications={notificationList}
              unreadNotificationCount={unreadNotificationCount}
              onRead={(notificationId) =>
                setNotificationList((currentNotifications) =>
                  currentNotifications.map((notification) =>
                    notification.id === notificationId
                      ? { ...notification, isRead: true }
                      : notification,
                  ),
                )
              }
              onClose={() => setIsNotificationsMenuOpen(false)}
            />
          )}
        </div>
        <ThemeToggle />
        <UserMenu student={student} />
      </div>
    </header>
  );
};
export default CabinetHeader;
