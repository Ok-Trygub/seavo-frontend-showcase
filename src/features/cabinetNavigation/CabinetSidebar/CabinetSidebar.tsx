'use client';
import { FC, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LuCalendar, LuClipboardCheck, LuGraduationCap, LuHouse, LuVideo } from 'react-icons/lu';
import { useLocale } from '@/providers/locale-provider';
import { useCloseOnOutsideClickOrEscape } from '@/hooks/useCloseOnOutsideClickOrEscape/useCloseOnOutsideClickOrEscape';
import type { Course } from '@/mockData/types/course';
import CoursesMenu from '@/features/cabinetNavigation/CabinetSidebar/CoursesMenu/CoursesMenu';
import {
  navigationItemBaseClasses,
  navigationItemClassesByState,
  sidebarPanelClasses,
} from '@/features/cabinetNavigation/CabinetSidebar/CabinetSidebar.styles';
interface CabinetSidebarProps {
  courses: Course[];
}
const CabinetSidebar: FC<CabinetSidebarProps> = ({ courses }) => {
  const { locale, translate } = useLocale();
  const pathname = usePathname();
  const [isCoursesMenuOpen, setIsCoursesMenuOpen] = useState(false);
  const isHomeActive = pathname.endsWith('/main');
  const isCoursesActive = pathname.includes('/courses');
  const isTestsActive = pathname.includes('/tests');
  const isVideosActive = pathname.includes('/videos');
  const closeCoursesMenu = () => setIsCoursesMenuOpen(false);
  const getNavigationItemClasses = (isActive: boolean) =>
    `${navigationItemBaseClasses} ${isActive ? navigationItemClassesByState.active : navigationItemClassesByState.inactive}`;
  const sidebarRef = useCloseOnOutsideClickOrEscape<HTMLElement>(
    closeCoursesMenu,
    isCoursesMenuOpen,
  );
  return (
    <aside ref={sidebarRef} className="sticky top-20 z-30 w-20 shrink-0 self-start">
      <nav className={sidebarPanelClasses}>
        <Link
          href={`/${locale}/main`}
          className={getNavigationItemClasses(isHomeActive)}
          aria-current={isHomeActive ? 'page' : undefined}
        >
          <LuHouse className="size-5" aria-hidden="true" />
          {translate('sidebar.home')}
        </Link>

        <div className="relative">
          <button
            type="button"
            onClick={() => setIsCoursesMenuOpen((isOpen) => !isOpen)}
            aria-expanded={isCoursesMenuOpen}
            className={getNavigationItemClasses(isCoursesActive)}
          >
            <LuGraduationCap className="size-5" aria-hidden="true" />
            {translate('sidebar.myCourses')}
          </button>

          {isCoursesMenuOpen && <CoursesMenu courses={courses} onNavigate={closeCoursesMenu} />}
        </div>

        <Link
          href={`/${locale}/tests`}
          className={getNavigationItemClasses(isTestsActive)}
          aria-current={isTestsActive ? 'page' : undefined}
        >
          <LuClipboardCheck className="size-5" aria-hidden="true" />
          {translate('sidebar.tests')}
        </Link>

        <Link
          href={`/${locale}/videos`}
          className={getNavigationItemClasses(isVideosActive)}
          aria-current={isVideosActive ? 'page' : undefined}
        >
          <LuVideo className="size-5" aria-hidden="true" />
          {translate('sidebar.videos')}
        </Link>

        <button type="button" className={getNavigationItemClasses(false)}>
          <LuCalendar className="size-5" aria-hidden="true" />
          {translate('sidebar.calendar')}
        </button>
      </nav>
    </aside>
  );
};
export default CabinetSidebar;
