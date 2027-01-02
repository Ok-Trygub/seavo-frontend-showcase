'use client';
import type { FC } from 'react';
import { LuLock } from 'react-icons/lu';

import PrimaryButton from '@/components/PrimaryButton/PrimaryButton';
import ProgressRing from '@/components/ProgressRing/ProgressRing';
import Tooltip from '@/components/Tooltip/Tooltip';
import { isPassingScore } from '@/mockData/courseRules';
import { platformFeatures } from '@/mockData/platformFeatures';
import type { CourseWithExamAccess } from '@/mockData/types/course';
import { useLocale } from '@/providers/locale-provider';
type CourseHeaderProps = {
  course: Pick<
    CourseWithExamAccess,
    | 'progress'
    | 'title'
    | 'startDate'
    | 'averageTestScore'
    | 'passingScore'
    | 'isFinalExamAvailable'
  >;
};
const CourseHeader: FC<CourseHeaderProps> = ({ course }) => {
  const { translate, localize } = useLocale();
  const meetsScoreThreshold = isPassingScore(course.averageTestScore, course.passingScore);
  return (
    <section className="course-header continue-card flex flex-wrap items-center gap-4 rounded-2xl p-4 sm:gap-6 sm:px-6 sm:py-5">
      <ProgressRing value={course.progress} label={translate('course.progressLabel')} />
      <div className="min-w-0 flex-[1_1_190px]">
        <h2 className="font-heading text-xl font-semibold leading-tight sm:text-[22px]">
          {localize(course.title)}
        </h2>
        <p className="mt-1 text-[13px] font-semibold text-muted-foreground sm:text-sm">
          {translate('coursePage.meta', { date: course.startDate })}
        </p>
        <p className="mt-3 flex items-baseline gap-1.5 whitespace-nowrap text-[13px] font-semibold text-muted-foreground sm:text-sm">
          {translate('coursePage.averageScoreLabel')}
          <span
            className={`font-semibold ${meetsScoreThreshold ? 'text-success' : 'text-warning'}`}
          >
            {course.averageTestScore}%
          </span>
        </p>
      </div>
      {platformFeatures.testsPath && (
        <div className="ml-auto shrink-0 self-start">
          {course.isFinalExamAvailable ? (
            <PrimaryButton size="sm">{translate('coursePage.finalTest')}</PrimaryButton>
          ) : (
            <Tooltip
              text={translate('tests.finalAccessHint', {
                threshold: course.passingScore,
              })}
            >
              <PrimaryButton size="sm" disabled>
                <LuLock className="size-3.5 shrink-0" aria-hidden />
                {translate('coursePage.finalTest')}
              </PrimaryButton>
            </Tooltip>
          )}
        </div>
      )}
    </section>
  );
};
export default CourseHeader;
