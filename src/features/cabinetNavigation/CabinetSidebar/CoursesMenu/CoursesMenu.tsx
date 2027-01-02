'use client';
import Link from 'next/link';
import { type FC } from 'react';

import type { Course } from '@/mockData/types/course';
import { useLocale } from '@/providers/locale-provider';
interface CoursesMenuProps {
  courses: Course[];
  onNavigate: () => void;
}
const CoursesMenu: FC<CoursesMenuProps> = ({ courses, onNavigate }) => {
  const { locale, localize } = useLocale();
  return (
    <ul className="courses-submenu glass-panel-soft z-40 flex flex-col gap-px rounded-2xl bg-background/70 p-1.5 backdrop-blur-xl backdrop-saturate-125 before:opacity-60 sm:absolute sm:top-0 sm:left-[calc(100%+0.875rem)] sm:w-56">
      {courses.map((course, courseIndex) => (
        <li key={course.id}>
          <Link
            href={`/${locale}/courses/${course.id}`}
            onClick={onNavigate}
            className="group flex cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-1.5 transition-colors hover:bg-(--popover-item-hover)"
          >
            <span
              className={`size-1.5 shrink-0 rounded-full ${courseIndex % 2 === 0 ? 'bg-(image:--courses-menu-bullet-teal)' : 'brand-gradient-diagonal'}`}
              aria-hidden="true"
            />
            <span className="truncate text-sm font-semibold text-foreground">
              {localize(course.title)}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
};
export default CoursesMenu;
