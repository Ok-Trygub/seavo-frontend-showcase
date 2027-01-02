'use client';
import { type FC } from 'react';

import ButtonLink from '@/components/ButtonLink/ButtonLink';
import { buttonSizeClasses } from '@/components/PrimaryButton/PrimaryButton.styles';
import LessonArticleBlock from '@/features/lessons/LessonArticleBlock/LessonArticleBlock';
import type { LessonContent } from '@/mockData/types/lessonContent';
import { useLocale } from '@/providers/locale-provider';
interface LessonArticleProps {
  lessonContent: LessonContent;
  testHref: string | null;
}
const LessonArticle: FC<LessonArticleProps> = ({ lessonContent, testHref }) => {
  const { translate } = useLocale();
  return (
    <article className="lesson-article @container grid min-w-0 grid-cols-1 gap-4 text-[15px] leading-[1.75] text-(--lesson-text) sm:text-base sm:leading-[1.75]">
      <header className="continue-card rounded-2xl px-4 py-5 sm:px-8 sm:py-7">
        <div className="grid grid-cols-[1fr_min(100%,76ch)_1fr]">
          <div className="col-start-2 col-end-4 flex flex-wrap items-center justify-between gap-2">
            <p className="text-[11px] font-semibold tracking-widest text-accent uppercase">
              {lessonContent.eyebrow}
            </p>
            {testHref && <ButtonLink href={testHref}>{translate('lesson.takeTest')}</ButtonLink>}
          </div>
          <h1 className="col-start-2 mt-3 font-heading text-xl leading-tight font-semibold text-foreground sm:text-2xl">
            {lessonContent.lessonLabel} · {lessonContent.title}
          </h1>
          <p className="col-start-2 mt-3 text-justify text-sm leading-relaxed">
            {lessonContent.lead}
          </p>
        </div>
      </header>
      <div className="min-w-0 rounded-2xl border border-(--lesson-card-border) bg-(--lesson-card-background) bg-(image:--lesson-card-gradient) px-4 py-6 shadow-(--lesson-card-shadow) sm:px-8 sm:pt-8">
        <div className="lesson-reading-column">
          {lessonContent.blocks.map((block, index) => (
            <LessonArticleBlock
              key={block.type === 'heading' ? block.sectionNumber : `${block.type}-${index}`}
              block={block}
            />
          ))}
        </div>
        <footer className="mt-7 flex items-center justify-between gap-3 border-t border-(--lesson-divider) pt-5 text-xs text-(--lesson-muted)">
          <span>
            {lessonContent.lessonLabel} · {lessonContent.title}
          </span>
          <button
            type="button"
            className={`${buttonSizeClasses.xs} lesson-scroll-top`}
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
                  ? 'instant'
                  : 'smooth',
              })
            }
          >
            {translate('lesson.backToTop')}
          </button>
        </footer>
      </div>
    </article>
  );
};
export default LessonArticle;
