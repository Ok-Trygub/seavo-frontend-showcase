'use client';
import { getExamSummary } from '@/mockData/courseRules';
import { FC } from 'react';
import { LuLock } from 'react-icons/lu';
import PrimaryButton from '@/components/PrimaryButton/PrimaryButton';
import { useLocale } from '@/providers/locale-provider';
import type { CourseTestsSummary } from '@/mockData/types/tests';
interface FinalExamCardProps {
  course: CourseTestsSummary;
}
const FinalExamCard: FC<FinalExamCardProps> = ({ course }) => {
  const { translate } = useLocale();
  const remainingBlockCount = course.blocksTotal - course.blocksPassed;
  const { hasPassedAllBlocks, meetsExamScoreThreshold } = getExamSummary(course);
  return (
    <div className="continue-card rounded-2xl p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-[11px] font-medium tracking-[0.06em] text-accent uppercase">
            {translate('tests.finalEyebrow')}
          </p>

          <h2 className="mt-2 font-heading text-lg font-medium text-foreground">
            {translate('tests.finalHeadline')}
          </h2>

          <div className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
            <div>
              <p className="text-[12px] text-muted-foreground">
                {translate('tests.blocksPassedLabel')}
              </p>
              <p
                className={`mt-0.5 text-[15px] font-semibold tabular-nums ${hasPassedAllBlocks ? 'text-success' : 'text-warning'}`}
              >
                {translate('tests.blocksPassedValue', {
                  done: course.blocksPassed,
                  total: course.blocksTotal,
                })}
              </p>
            </div>

            <div>
              <p className="text-[12px] text-muted-foreground">
                {translate('tests.averageScoreLabel')}
              </p>
              <p
                className={`mt-0.5 text-[15px] font-semibold tabular-nums ${meetsExamScoreThreshold ? 'text-success' : 'text-warning'}`}
              >
                {course.averageScore}%
              </p>
            </div>

            <div>
              <p className="text-[12px] text-muted-foreground">
                {translate(
                  typeof course.finalTestScore !== 'number'
                    ? 'tests.thresholdLabel'
                    : 'tests.finalResultLabel',
                )}
              </p>
              <p
                className={`mt-0.5 text-[15px] font-semibold tabular-nums ${typeof course.finalTestScore !== 'number' ? 'text-foreground' : 'text-success'}`}
              >
                {course.finalTestScore ?? course.finalTestThreshold}%
              </p>
            </div>
          </div>
        </div>

        {course.isFinalTestUnlocked ? (
          <PrimaryButton size="sm" className="shrink-0">
            {translate(
              typeof course.finalTestScore !== 'number' ? 'tests.finalStart' : 'tests.retake',
            )}
          </PrimaryButton>
        ) : (
          <PrimaryButton size="sm" disabled className="shrink-0">
            <LuLock className="size-3.5" aria-hidden="true" />
            {translate('coursePage.finalTest')}
          </PrimaryButton>
        )}
      </div>

      {!course.isFinalTestUnlocked && (
        <p className="mt-4 flex items-center gap-2 text-[12px] text-warning">
          <span className="warning-gradient-diagonal size-2 shrink-0 rounded-full" />
          {translate('tests.blocksLeftHint', { count: remainingBlockCount })}
        </p>
      )}
    </div>
  );
};
export default FinalExamCard;
