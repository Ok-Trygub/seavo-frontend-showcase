'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { type FC, useState } from 'react';
import { LuLogOut, LuSettings } from 'react-icons/lu';

import { useCloseOnOutsideClickOrEscape } from '@/hooks/useCloseOnOutsideClickOrEscape/useCloseOnOutsideClickOrEscape';
import type { StudentProfile } from '@/mockData/types/course';
import { useLocale } from '@/providers/locale-provider';
interface UserMenuProps {
  student: StudentProfile;
}
const UserMenu: FC<UserMenuProps> = ({ student }) => {
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const { locale, translate } = useLocale();
  const router = useRouter();
  const closeUserMenu = () => setIsUserMenuOpen(false);
  const handleLogout = () => {
    closeUserMenu();
    router.push('/');
  };
  const userMenuRef = useCloseOnOutsideClickOrEscape<HTMLDivElement>(closeUserMenu, isUserMenuOpen);
  return (
    <div ref={userMenuRef} className="relative">
      <button
        type="button"
        onClick={() => setIsUserMenuOpen((isMenuOpen) => !isMenuOpen)}
        aria-expanded={isUserMenuOpen}
        aria-label={translate('topbar.account')}
        className="inline-flex size-9 cursor-pointer items-center justify-center rounded-full bg-accent-soft text-xs font-medium text-accent transition-colors hover:bg-hover"
      >
        {student.initials}
      </button>

      {isUserMenuOpen && (
        <div className="popover-glass absolute top-[calc(100%+0.5rem)] right-0 z-50 w-56 rounded-xl border p-1.5">
          <p className="px-2.5 py-2 text-xs break-all text-muted-foreground">{student.email}</p>
          <div className="my-1 h-px bg-border" />
          <Link
            href={`/${locale}/settings`}
            onClick={closeUserMenu}
            className="group flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm text-foreground transition-colors hover:bg-hover"
          >
            <LuSettings
              className="size-4 text-muted-foreground transition-colors group-hover:text-accent"
              aria-hidden="true"
            />
            {translate('topbar.settings')}
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="group flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm text-foreground transition-colors hover:bg-hover"
          >
            <LuLogOut
              className="size-4 text-muted-foreground transition-colors group-hover:text-accent"
              aria-hidden="true"
            />
            {translate('topbar.logout')}
          </button>
        </div>
      )}
    </div>
  );
};
export default UserMenu;
