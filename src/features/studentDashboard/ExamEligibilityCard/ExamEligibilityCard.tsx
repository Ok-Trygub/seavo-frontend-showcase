import { getExamProgress } from '@/mockData/courseRules';
import Link from 'next/link';
import { LuClipboardCheck } from 'react-icons/lu';
import {
  buttonBaseClasses,
  buttonSizeClasses,
} from '@/components/PrimaryButton/PrimaryButton.styles';
import { secondaryButtonVariantClasses } from '@/components/SecondaryButton/SecondaryButton.styles';
import type { Locale } from '@/locales/config';
import { translate } from '@/locales/translate';
import type { CourseDetail } from '@/mockData/types/course';
interface ExamEligibilityCardProps {
  course: CourseDetail;
  locale: Locale;
}
export default function ExamEligibilityCard({ course, locale }: ExamEligibilityCardProps) {
  const { averageTestScore, blocksTotal, finalTestThreshold } = course;
  const { completedBlockCount, meetsScoreThreshold, isEligibleForExam } = getExamProgress(
    course,
    'all',
  );
  return (
    <section className="flex flex-col gap-3 rounded-2xl border border-(--tile-glass-border) bg-(--tile-glass-background) bg-(image:--tile-glass-surface) p-5 shadow-(--tile-glass-shadow)">
      <div className="flex items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 text-[11px] font-bold tracking-[0.08em] text-accent uppercase">
          <LuClipboardCheck className="size-4" aria-hidden />
          {translate(locale, 'home.admission')}
        </h2>
        <Link
          className={`${buttonBaseClasses} ${secondaryButtonVariantClasses.tinted} ${buttonSizeClasses.xs} shrink-0`}
          href={`/${locale}/tests`}
        >
          {translate(locale, 'home.goTests')}
        </Link>
      </div>

      <div className="flex flex-1 items-center">
        <div className="flex min-w-0 items-center gap-4">
          <div
            className="grid size-20 shrink-0 place-items-center rounded-full p-1.5"
            style={{
              background: `conic-gradient(var(--${meetsScoreThreshold ? 'success' : 'warning'}-text) ${averageTestScore}%, var(--progress-track) 0)`,
            }}
          >
            <span className="grid size-full place-items-center rounded-full bg-card-solid font-heading text-xl font-semibold">
              {averageTestScore}%
            </span>
          </div>
          <div>
            <p className="font-heading text-lg font-semibold">
              {translate(locale, 'tests.averageScoreLabel')}
            </p>
            <p className="text-[13px] text-muted-foreground">
              {translate(locale, 'home.examThreshold', { threshold: finalTestThreshold })}
            </p>
            <p
              className={`mt-1 text-xs ${isEligibleForExam ? 'text-success' : 'text-muted-foreground'}`}
            >
              {translate(
                locale,
                isEligibleForExam ? 'tests.admissionOpen' : 'tests.admissionClosed',
              )}
            </p>
          </div>
        </div>
      </div>
      <div>
        <div className="mb-2 flex gap-1.5" aria-hidden>
          {Array.from({ length: blocksTotal }, (_, blockIndex) => (
            <span
              key={blockIndex}
              className={`h-1.5 flex-1 rounded-full ${blockIndex < completedBlockCount ? 'bg-success' : 'bg-progress-track'}`}
            />
          ))}
        </div>
        <p className="text-[13px] text-muted-foreground">
          {translate(locale, 'home.blocksDone', { done: completedBlockCount, total: blocksTotal })}
        </p>
      </div>
    </section>
  );
}
