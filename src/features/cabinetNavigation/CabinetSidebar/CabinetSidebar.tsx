'use client';
import { platformFeatures } from '@/mockData/platformFeatures';
import { type FC, useState } from 'react';
import NavigationLink, {
  type NavigationItem,
} from '@/features/cabinetNavigation/CabinetSidebar/NavigationLink/NavigationLink';
import { usePathname } from 'next/navigation';
import {
  LuBookOpenText,
  LuMessagesSquare,
  LuShipWheel,
  LuStar,
  LuClipboardCheck,
  LuGraduationCap,
  LuHouse,
  LuVideo,
} from 'react-icons/lu';
import { useLocale } from '@/providers/locale-provider';
import { useCloseOnOutsideClickOrEscape } from '@/hooks/useCloseOnOutsideClickOrEscape/useCloseOnOutsideClickOrEscape';
import type { Course } from '@/mockData/types/course';
import CoursesMenu from '@/features/cabinetNavigation/CabinetSidebar/CoursesMenu/CoursesMenu';
import {
  getNavigationItemClasses,
  sidebarClasses,
  sidebarPanelClasses,
} from '@/features/cabinetNavigation/CabinetSidebar/CabinetSidebar.styles';
const homeItem: NavigationItem = { path: 'main', icon: LuHouse, label: 'sidebar.home' };
const navigationItems: NavigationItem[] = [
  { path: 'reference', icon: LuBookOpenText, label: 'sidebar.reference' },
  ...(platformFeatures.videosPath
    ? [{ path: platformFeatures.videosPath, icon: LuVideo, label: 'sidebar.videos' } as const]
    : []),
  ...(platformFeatures.testsPath
    ? [
        {
          path: platformFeatures.testsPath,
          icon: LuClipboardCheck,
          label: 'sidebar.tests',
        } as const,
      ]
    : []),
  ...(platformFeatures.scenariosPath
    ? [
        {
          path: platformFeatures.scenariosPath,
          icon: LuShipWheel,
          label: 'sidebar.scenarios',
        } as const,
      ]
    : []),
  { path: platformFeatures.flashcardsPath, icon: LuMessagesSquare, label: 'sidebar.flashcards' },
  { path: 'archive', icon: LuStar, label: 'sidebar.archive' },
];
interface CabinetSidebarProps {
  courses: Course[];
  isMobile?: boolean;
}
const CabinetSidebar: FC<CabinetSidebarProps> = ({ courses, isMobile = false }) => {
  const { translate } = useLocale();
  const pathname = usePathname();
  const [isCoursesMenuOpen, setIsCoursesMenuOpen] = useState(false);
  const isCoursesActive = pathname.includes('/courses');
  const closeCoursesMenu = () => setIsCoursesMenuOpen(false);
  const sidebarRef = useCloseOnOutsideClickOrEscape<HTMLElement>(
    closeCoursesMenu,
    isCoursesMenuOpen,
  );
  const closeNavigation = () => {
    closeCoursesMenu();
    if (isMobile) sidebarRef.current?.closest<HTMLElement>('[popover]')?.hidePopover();
  };
  return (
    <aside ref={sidebarRef} className={isMobile ? undefined : sidebarClasses}>
      <nav aria-label={translate('sidebar.menu')} className={sidebarPanelClasses}>
        <NavigationLink item={homeItem} onNavigate={closeNavigation} />
        <div className="relative w-full min-w-0">
          <button
            type="button"
            onClick={() => setIsCoursesMenuOpen((isOpen) => !isOpen)}
            aria-expanded={isCoursesMenuOpen}
            className={getNavigationItemClasses(isCoursesActive)}
          >
            <LuGraduationCap className="size-5" aria-hidden="true" />
            {translate('sidebar.myCourses')}
          </button>

          {isCoursesMenuOpen && <CoursesMenu courses={courses} onNavigate={closeNavigation} />}
        </div>

        {navigationItems.map((item) => (
          <NavigationLink key={item.path} item={item} onNavigate={closeNavigation} />
        ))}
      </nav>
    </aside>
  );
};
export default CabinetSidebar;
