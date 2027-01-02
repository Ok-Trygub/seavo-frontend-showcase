import type { FC } from 'react';
import { LuClipboardCheck } from 'react-icons/lu';

import ButtonLink from '@/components/ButtonLink/ButtonLink';
import ProgressRing from '@/components/ProgressRing/ProgressRing';
import type { Locale } from '@/locales/config';
import { translate } from '@/locales/translate';
import { isPassingScore } from '@/mockData/courseRules';
import { platformFeatures } from '@/mockData/platformFeatures';
import type { CourseWithExamAccess } from '@/mockData/types/course';
interface ExamEligibilityCardProps {
  course: Pick<CourseWithExamAccess, 'averageTestScore' | 'passingScore' | 'isFinalExamAvailable'>;
  locale: Locale;
}
const ExamEligibilityCard: FC<ExamEligibilityCardProps> = ({ course, locale }) => {
  const { averageTestScore, passingScore } = course;
  const meetsScoreThreshold = isPassingScore(course.averageTestScore, course.passingScore);
  return (
    <section className="flex flex-col gap-3 rounded-2xl border border-(--tile-glass-border) bg-(--tile-glass-background) bg-(image:--tile-glass-surface) p-5 shadow-(--tile-glass-shadow)">
      <div className="flex items-center justify-between gap-2">
        <h2 className="dashboard-action-title flex items-center gap-2 text-[11px] font-bold tracking-[0.08em] text-accent uppercase">
          <LuClipboardCheck className="size-4" aria-hidden />
          {translate(locale, 'home.admission')}
        </h2>
        <ButtonLink
          variant="tinted"
          size="xs"
          className="shrink-0"
          href={`/${locale}/${platformFeatures.testsPath ?? platformFeatures.flashcardsPath}`}
        >
          {translate(locale, platformFeatures.testsPath ? 'home.goTests' : 'sidebar.flashcards')}
        </ButtonLink>
      </div>

      <div className="flex min-w-0 items-center gap-5">
        <ProgressRing
          value={averageTestScore}
          size="sm"
          tone={meetsScoreThreshold ? 'success' : 'warning'}
        />
        <div>
          <p className="font-heading text-lg font-semibold">
            {translate(locale, 'tests.averageScoreLabel')}
          </p>
          <p className="text-[13px] text-muted-foreground">
            {translate(locale, 'home.examThreshold', { threshold: passingScore })}
          </p>
          {course.isFinalExamAvailable && (
            <p className="mt-1 text-xs text-success">{translate(locale, 'tests.admissionOpen')}</p>
          )}
        </div>
      </div>
      {!course.isFinalExamAvailable && (
        <p
          data-tone="warning"
          className="mt-2 flex items-start gap-2 text-xs leading-5 text-warning"
        >
          <span aria-hidden className="mt-[7px] size-1.5 shrink-0 rounded-full bg-current" />
          {translate(locale, 'tests.finalAccessHint', { threshold: passingScore })}
        </p>
      )}
    </section>
  );
};
export default ExamEligibilityCard;
