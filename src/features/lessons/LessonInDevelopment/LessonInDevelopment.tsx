'use client';
import { type FC } from 'react';

import type { LocalizedText } from '@/mockData/types/course';
import { useLocale } from '@/providers/locale-provider';
type LessonInDevelopmentProps = {
  blockTitle: LocalizedText;
  lessonTitle: LocalizedText;
};
const LessonInDevelopment: FC<LessonInDevelopmentProps> = ({ blockTitle, lessonTitle }) => {
  const { localize, translate } = useLocale();
  return (
    <div className="flex flex-col gap-3">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
        {localize(blockTitle)}
      </p>
      <h1 className="font-heading text-3xl font-medium text-foreground">{localize(lessonTitle)}</h1>
      <div className="mt-2 rounded-2xl border border-border bg-card p-10 text-center text-muted-foreground">
        {translate('lesson.inDevelopment')}
      </div>
    </div>
  );
};
export default LessonInDevelopment;
