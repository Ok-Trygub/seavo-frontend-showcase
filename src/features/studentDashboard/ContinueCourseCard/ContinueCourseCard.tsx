'use client';
import type { FC } from 'react';

import ButtonLink from '@/components/ButtonLink/ButtonLink';
import ProgressRing from '@/components/ProgressRing/ProgressRing';
import type { CourseWithExamAccess } from '@/mockData/types/course';
import { useLocale } from '@/providers/locale-provider';
interface ContinueCourseCardProps {
  course: Pick<CourseWithExamAccess, 'id' | 'title' | 'progress'>;
}
const ContinueCourseCard: FC<ContinueCourseCardProps> = ({ course }) => {
  const { locale, translate, localize } = useLocale();
  return (
    <section className="continue-card flex flex-wrap items-center gap-4 rounded-2xl p-4 sm:gap-6 sm:px-6 sm:py-5">
      <ProgressRing value={course.progress} label={translate('course.progressLabel')} />

      <div className="min-w-0 flex-[1_1_190px]">
        <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-accent">
          {translate('continue.eyebrow')}
        </p>
        <h2 className="mt-2 font-heading text-xl font-semibold leading-tight sm:text-[22px]">
          {localize(course.title)}
        </h2>

        <p className="mt-1 text-[13px] font-semibold text-muted-foreground sm:text-sm">
          {translate('home.courseStartDate', { date: '31.12.2026' })}
        </p>
      </div>
      <ButtonLink href={`/${locale}/courses/${course.id}`} className="ml-auto shrink-0 self-start">
        {translate('continue.action')}
      </ButtonLink>
    </section>
  );
};
export default ContinueCourseCard;
