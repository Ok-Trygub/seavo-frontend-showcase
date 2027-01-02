import Link from 'next/link';
import type { FC, ReactNode } from 'react';
import type { IconType } from 'react-icons';
import { LuChevronRight, LuTrendingUp } from 'react-icons/lu';
import { PiBookOpenDuotone } from 'react-icons/pi';

import IconBadge from '@/components/IconBadge/IconBadge';
import { getAdditionalProgressItems } from '@/features/studentDashboard/LearningProgressCard/progressItems';
import type { Locale } from '@/locales/config';
import type { TranslationKey } from '@/locales/index';
import { translate } from '@/locales/translate';
import type { CourseWithExamAccess } from '@/mockData/types/course';
interface LearningProgressCardProps {
  course: Pick<CourseWithExamAccess, 'id' | 'blocks'>;
  locale: Locale;
}
interface ProgressItem {
  label: TranslationKey;
  icon: IconType;
  color: string;
  tone: 'blue' | 'amber' | 'green';
  count: ReactNode;
  total: number | null;
  path: string | null;
}
const LearningProgressCard: FC<LearningProgressCardProps> = ({ course, locale }) => {
  const { blocks, id: courseId } = course;
  const lessonsDone = blocks.reduce((sum, block) => sum + block.lessonsDone, 0);
  const totalLessons = blocks.reduce((sum, block) => sum + block.lessonsTotal, 0);
  const progressItems: ProgressItem[] = [
    {
      label: 'archive.lessons',
      icon: PiBookOpenDuotone,
      color: 'text-accent',
      tone: 'blue',
      count: lessonsDone,
      total: totalLessons,
      path: `courses/${courseId}`,
    },
    ...getAdditionalProgressItems(blocks, totalLessons),
  ];
  return (
    <section className="glass-panel-soft flex min-w-0 flex-col gap-5 rounded-2xl p-5">
      <h2 className="flex items-center gap-2 text-[11px] font-bold tracking-[0.08em] text-accent uppercase">
        <LuTrendingUp className="size-4" aria-hidden />
        {translate(locale, 'home.preparation')}
      </h2>
      <ul className="grid grid-rows-3 divide-y divide-card-border/60">
        {progressItems.map(({ label, icon: Icon, color, tone, count, total, path }) => (
          <li key={path}>
            <Link
              href={`/${locale}/${path}`}
              className="group flex h-full items-center gap-2 rounded-xl px-1 py-2 transition-colors hover:bg-hover/60 sm:gap-3 sm:px-1.5"
            >
              <IconBadge tone={tone} variant="raised" className={`size-7 rounded-[9px] ${color}`}>
                <Icon className="size-[18px]" aria-hidden />
              </IconBadge>
              <span className="font-heading text-[15px] font-semibold">
                {translate(locale, label)}
              </span>
              <span className="ml-auto font-heading text-sm font-semibold whitespace-nowrap tabular-nums">
                {count}
                {total !== null && <span className="text-muted-foreground"> / {total}</span>}
              </span>
              <LuChevronRight
                className="size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-accent"
                aria-hidden
              />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
};
export default LearningProgressCard;
