import { getReviewSuggestions } from '@/mockData/courseRules';
import Link from 'next/link';
import { LuChevronRight, LuTarget } from 'react-icons/lu';
import type { Locale } from '@/locales/config';
import { translate } from '@/locales/translate';
import type { CourseDetail } from '@/mockData/types/course';
interface LessonsToReviewProps {
  course: CourseDetail;
  locale: Locale;
}
export default function LessonsToReview({ course, locale }: LessonsToReviewProps) {
  const { lessonsToReview, threshold, hasResults } = getReviewSuggestions(course);
  return (
    <section className="min-w-0 rounded-2xl border border-(--tile-glass-border) bg-(--tile-glass-background) bg-(image:--tile-glass-surface) p-5 shadow-(--tile-glass-shadow)">
      <h2 className="flex items-center gap-2 text-[11px] font-bold tracking-[0.08em] text-accent uppercase">
        <LuTarget className="size-4" aria-hidden />
        {translate(locale, 'home.review')}
      </h2>
      <p className="mt-4 mb-2 text-[13px] text-muted-foreground">
        {lessonsToReview.length
          ? translate(locale, 'home.reviewHint', { threshold })
          : translate(locale, hasResults ? 'home.reviewClear' : 'home.reviewEmpty')}
      </p>
      <ul className="max-h-44 overflow-y-auto">
        {lessonsToReview.map((lesson) => (
          <li key={lesson.id} className="border-t border-border">
            <Link
              href={`/${locale}/courses/${course.id}/lessons/${lesson.id}`}
              className="flex items-center gap-3 py-3.5 text-sm font-medium hover:text-accent"
            >
              <span className="rounded-lg bg-warning-soft px-2 py-1 text-xs font-semibold text-warning tabular-nums">
                {lesson.testScore}%
              </span>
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
}
