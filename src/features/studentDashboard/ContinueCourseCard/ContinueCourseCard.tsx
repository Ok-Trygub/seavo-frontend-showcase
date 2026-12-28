'use client';
import { FC } from 'react';
import Link from 'next/link';
import ProgressBar from '@/components/ProgressBar/ProgressBar';
import {
  buttonBaseClasses,
  buttonSizeClasses,
  buttonToneClasses,
  buttonVariantClasses,
} from '@/components/PrimaryButton/PrimaryButton.styles';
import { useLocale } from '@/providers/locale-provider';
import type { LocalizedText } from '@/mockData/types/course';
import type { TranslationKey } from '@/locales/index';
type CourseProgressSummary = {
  openedBlockCount: number;
  totalBlockCount: number;
  progressPercent: number;
};
type ContinueCourseCardProps = {
  cardTitle: TranslationKey;
  courseTitle: LocalizedText;
  href: string;
  courseProgress?: CourseProgressSummary;
};
const ContinueCourseCard: FC<ContinueCourseCardProps> = ({
  cardTitle,
  courseTitle,
  href,
  courseProgress,
}) => {
  const { locale, translate, localize } = useLocale();
  return (
    <div className="continue-card block rounded-2xl px-5 py-4">
      <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-accent">
        {translate(cardTitle)}
      </p>
      <div className="mt-2 flex flex-wrap items-center gap-4">
        <div className="min-w-0 flex-1">
          <p className="truncate text-[15px] font-semibold text-foreground">
            {localize(courseTitle)}
          </p>
          {courseProgress && (
            <p className="mt-0.5 truncate text-sm text-muted-foreground">
              {translate('home.availableSummary', {
                opened: courseProgress.openedBlockCount,
                total: courseProgress.totalBlockCount,
                progress: courseProgress.progressPercent,
              })}
            </p>
          )}
        </div>
        <Link
          href={`/${locale}${href}`}
          className={`${buttonBaseClasses} ${buttonVariantClasses.gradient} ${buttonToneClasses.electric} ${buttonSizeClasses.sm} shrink-0`}
        >
          {translate('continue.action')}
        </Link>
      </div>
      {courseProgress && (
        <div className="mt-3">
          <ProgressBar
            segmented
            value={courseProgress.progressPercent}
            label={translate('course.progressLabel')}
          />
        </div>
      )}
    </div>
  );
};
export default ContinueCourseCard;
