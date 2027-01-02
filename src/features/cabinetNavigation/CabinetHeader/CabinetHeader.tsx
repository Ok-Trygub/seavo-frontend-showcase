'use client';
import { type FC, useState } from 'react';
import { LuBell, LuMenu, LuX } from 'react-icons/lu';

import NotificationsMenu from '@/features/cabinetNavigation/CabinetHeader/NotificationsMenu/NotificationsMenu';
import PlatformLogo from '@/features/cabinetNavigation/CabinetHeader/PlatformLogo/PlatformLogo';
import ThemeToggle from '@/features/cabinetNavigation/CabinetHeader/ThemeToggle/ThemeToggle';
import UserMenu from '@/features/cabinetNavigation/CabinetHeader/UserMenu/UserMenu';
import CabinetSidebar from '@/features/cabinetNavigation/CabinetSidebar/CabinetSidebar';
import { myCourses, student } from '@/mockData/dashboard';
import { notifications } from '@/mockData/notifications';
import { useLocale } from '@/providers/locale-provider';
const CabinetHeader: FC = () => {
  const [notificationList, setNotificationList] = useState(notifications);
  const [isNotificationsMenuOpen, setIsNotificationsMenuOpen] = useState(false);
  const { translate } = useLocale();
  const unreadNotificationCount = notificationList.filter(
    (notification) => !notification.isRead,
  ).length;
  return (
    <header
      data-header
      className="fixed inset-x-0 top-0 z-50 flex h-16 items-center justify-between gap-3 bg-header px-5 bg-(image:--header-surface-gradient) shadow-(--header-shadow)"
    >
      <div className="flex items-center gap-1.5">
        <PlatformLogo />
        <div className="group sm:hidden">
          <button
            type="button"
            popoverTarget="mobile-navigation"
            aria-label={translate('sidebar.menu')}
            className="flex size-11 cursor-pointer items-center justify-center rounded-lg text-foreground hover:bg-hover"
          >
            <LuMenu className="size-5 group-has-[:popover-open]:hidden" aria-hidden="true" />
            <LuX className="hidden size-5 group-has-[:popover-open]:block" aria-hidden="true" />
          </button>
          <div
            id="mobile-navigation"
            popover="auto"
            className="fixed inset-auto top-16 left-0 m-0 max-h-[calc(100dvh-4rem)] w-[min(290px,88vw)] overflow-y-auto overscroll-contain bg-transparent p-0 text-foreground backdrop:top-16 backdrop:bg-black/40 sm:hidden"
          >
            <CabinetSidebar courses={myCourses} isMobile />
          </div>
        </div>
      </div>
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
