'use client';
import { useRouter } from 'next/navigation';
import { FC } from 'react';
import type { LessonContent } from '@/mockData/types/lessonContent';
import PrimaryButton from '@/components/PrimaryButton/PrimaryButton';
import { useLocale } from '@/providers/locale-provider';
import LessonArticleBlock from '@/features/lessons/LessonArticleBlock/LessonArticleBlock';
interface LessonArticleProps {
  lessonContent: LessonContent;
  testHref: string;
}
const LessonArticle: FC<LessonArticleProps> = ({ lessonContent, testHref }) => {
  const router = useRouter();
  const { translate } = useLocale();
  return (
    <article className="flex flex-col gap-4 rounded-2xl border border-(--lesson-card-border) bg-(--lesson-card-background) bg-(image:--lesson-card-gradient) shadow-(--lesson-card-shadow) px-6 py-7 text-[15px] leading-[1.8] backdrop-blur-[10px] text-(--lesson-text) sm:px-8">
      <p className="text-xs font-semibold tracking-[0.14em] uppercase text-(--lesson-eyebrow)">
        {lessonContent.eyebrow}
      </p>
      <h1 className="font-heading text-2xl font-medium text-(--lesson-heading)">
        {lessonContent.lessonLabel} · {lessonContent.title}
      </h1>
      <p className="text-[14px] text-(--lesson-muted)">{lessonContent.lead}</p>
      {lessonContent.blocks.map((block, contentBlockIndex) => (
        <LessonArticleBlock key={contentBlockIndex} block={block} />
      ))}
      <div className="flex justify-center border-t border-(--lesson-divider) pt-5">
        <PrimaryButton onClick={() => router.push(testHref)}>
          {translate('lesson.takeTest')}
        </PrimaryButton>
      </div>
    </article>
  );
};
export default LessonArticle;
