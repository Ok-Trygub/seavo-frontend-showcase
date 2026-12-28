'use client';
import { getExamProgress } from '@/mockData/courseRules';
import { FC } from 'react';
import { LuLock } from 'react-icons/lu';
import ProgressBar from '@/components/ProgressBar/ProgressBar';
import PrimaryButton from '@/components/PrimaryButton/PrimaryButton';
import Tooltip from '@/components/Tooltip/Tooltip';
import { useLocale } from '@/providers/locale-provider';
import type { CourseDetail } from '@/mockData/types/course';
type CourseHeaderProps = {
  course: CourseDetail;
};
const CourseHeader: FC<CourseHeaderProps> = ({ course }) => {
  const { translate, localize } = useLocale();
  const {
    completedBlockCount,
    requiredBlocks,
    allBlocksComplete,
    meetsScoreThreshold,
    isEligibleForExam,
  } = getExamProgress(course, 'opened');
  const getRequirementBadgeClasses = (isRequirementMet: boolean) => {
    const requirementBaseClasses =
      'inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs text-muted-foreground shadow-(--admission-chip-highlight)';
    if (isRequirementMet) {
      return `${requirementBaseClasses} border-(--admission-chip-met-border) bg-(--admission-chip-met-background)`;
    }
    return `${requirementBaseClasses} border-(--admission-chip-pending-border) bg-(--admission-chip-pending-background)`;
  };
  const getRequirementValueClasses = (isRequirementMet: boolean) =>
    `font-semibold ${isRequirementMet ? 'text-(--admission-value-met)' : 'text-(--admission-value-pending)'}`;
  return (
    <section className="continue-card rounded-2xl px-5 py-4">
      <div className="flex flex-wrap items-start gap-4">
        <div className="min-w-0 flex-1">
          <h1 className="font-heading text-xl font-semibold text-foreground">
            {localize(course.title)}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {translate('coursePage.meta', {
              date: course.startDate,
              progress: course.progress,
              opened: course.blocksOpened,
              total: course.blocksTotal,
            })}
          </p>
          <div className="mt-3">
            <ProgressBar
              value={course.progress}
              gradient={course.progress === 100 ? 'teal' : 'brand'}
              label={translate('course.progressLabel')}
            />
          </div>
        </div>
        {isEligibleForExam ? (
          <PrimaryButton size="sm" className="shrink-0">
            {translate('coursePage.finalTest')}
          </PrimaryButton>
        ) : (
          <Tooltip
            className="shrink-0"
            text={translate('coursePage.admissionTooltip', {
              threshold: course.finalTestThreshold,
            })}
          >
            <PrimaryButton size="sm" disabled>
              <LuLock className="size-3.5" aria-hidden="true" />
              {translate('coursePage.finalTest')}
            </PrimaryButton>
          </Tooltip>
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2.5 border-t border-border pt-3.5">
        <span className={getRequirementBadgeClasses(allBlocksComplete)}>
          <span
            className={`size-1.5 shrink-0 rounded-full shadow-(--admission-bullet-shadow) ${allBlocksComplete ? 'bg-(image:--admission-bullet-met)' : 'bg-(image:--admission-bullet-pending)'}`}
            aria-hidden="true"
          />
          {translate('coursePage.blocksTestsLabel')}
          <b className={getRequirementValueClasses(allBlocksComplete)}>
            {translate('coursePage.blocksTestsValue', {
              done: completedBlockCount,
              opened: requiredBlocks,
            })}
          </b>
          {translate('coursePage.blocksTestsCompleted')}
        </span>
        <span className={getRequirementBadgeClasses(meetsScoreThreshold)}>
          <span
            className={`size-1.5 shrink-0 rounded-full shadow-(--admission-bullet-shadow) ${meetsScoreThreshold ? 'bg-(image:--admission-bullet-met)' : 'bg-(image:--admission-bullet-pending)'}`}
            aria-hidden="true"
          />
          <span className="text-foreground">{translate('coursePage.averageScoreLabel')}</span>
          <b className={getRequirementValueClasses(meetsScoreThreshold)}>
            {course.averageTestScore}%
          </b>
        </span>
      </div>
    </section>
  );
};
export default CourseHeader;
