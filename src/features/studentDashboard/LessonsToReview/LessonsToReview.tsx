import Link from 'next/link';
import type { FC } from 'react';
import { LuChevronRight, LuTarget } from 'react-icons/lu';

import TestScoreBadge from '@/components/TestScoreBadge/TestScoreBadge';
import type { Locale } from '@/locales/config';
import { translate } from '@/locales/translate';
import { isPassingScore } from '@/mockData/courseRules';
import type { CourseWithExamAccess, Lesson } from '@/mockData/types/course';
interface LessonsToReviewProps {
  course: CourseWithExamAccess;
  locale: Locale;
}
const LessonsToReview: FC<LessonsToReviewProps> = ({ course, locale }) => {
  const threshold = course.passingScore;
  const scoredLessons = course.blocks
    .filter((block) => block.status !== 'locked')
    .flatMap((block) => block.lessons)
    .filter(
      (
        lesson,
      ): lesson is Lesson & {
        testScore: number;
      } => lesson.status !== 'locked' && typeof lesson.testScore === 'number',
    );
  const lessonsToReview = scoredLessons
    .filter((lesson) => !isPassingScore(lesson.testScore, threshold))
    .sort((first, second) => first.testScore - second.testScore);
  const hasResults = scoredLessons.length > 0;
  return (
    <section className="flex min-w-0 flex-col rounded-2xl border border-(--tile-glass-border) bg-(--tile-glass-background) bg-(image:--tile-glass-surface) p-5 shadow-(--tile-glass-shadow)">
      <h2 className="flex items-center gap-2 text-[11px] font-bold tracking-[0.08em] text-accent uppercase">
        <LuTarget className="size-4" aria-hidden />
        {translate(locale, 'home.review')}
      </h2>
      <p className="mt-1.5 mb-[30px] text-[13px] text-muted-foreground">
        {lessonsToReview.length
          ? translate(locale, 'home.reviewHint', { threshold })
          : translate(locale, hasResults ? 'home.reviewClear' : 'home.reviewEmpty')}
      </p>
      <ul className="mt-auto max-h-44 overflow-y-auto">
        {lessonsToReview.map((lesson) => (
          <li key={lesson.id} className="border-t border-border">
            <Link
              href={`/${locale}/courses/${course.id}/lessons/${lesson.id}`}
              className="flex items-center gap-3 py-2.5 text-sm font-medium hover:text-accent"
            >
              <TestScoreBadge score={lesson.testScore} isPassed={false} />
              {lesson.title[locale]}
              <LuChevronRight
                className="ml-auto size-4 shrink-0 text-muted-foreground"
                aria-hidden
              />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
};
export default LessonsToReview;
