'use client';
import { FC } from 'react';
import Link from 'next/link';
import { useLocale } from '@/providers/locale-provider';
import type { Course } from '@/mockData/types/course';
interface CoursesMenuProps {
  courses: Course[];
  onNavigate: () => void;
}
const CoursesMenu: FC<CoursesMenuProps> = ({ courses, onNavigate }) => {
  const { locale, localize } = useLocale();
  return (
    <ul className="popover-glass absolute top-0 left-[calc(100%+0.875rem)] z-40 flex w-56 flex-col rounded-2xl border p-1.5">
      {courses.map((course, courseIndex) => (
        <li key={course.id}>
          <Link
            href={`/${locale}/courses/${course.id}`}
            onClick={onNavigate}
            className="group flex cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 transition-colors hover:bg-(--popover-item-hover)"
          >
            <span
              className={`size-2 shrink-0 rounded-full ${courseIndex % 2 === 0 ? 'bg-(image:--courses-menu-bullet-teal)' : 'brand-gradient-diagonal'}`}
              aria-hidden="true"
            />
            <span className="truncate text-sm text-foreground">{localize(course.title)}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
};
export default CoursesMenu;
