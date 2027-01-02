import type { FC } from 'react';

import TestScoreBadge from '@/components/TestScoreBadge/TestScoreBadge';
import LessonNumberBadge from '@/features/learning/LessonNumberBadge/LessonNumberBadge';
import { isPassingScore } from '@/mockData/courseRules';
import type { Lesson } from '@/mockData/types/course';
import { useLocale } from '@/providers/locale-provider';
type LessonRowContentProps = {
  lesson: Lesson;
  scoreThreshold: number;
};
const LessonRowContent: FC<LessonRowContentProps> = ({ lesson, scoreThreshold }) => {
  const { translate, localize } = useLocale();
  const { status, testScore } = lesson;
  return (
    <>
      <LessonNumberBadge number={lesson.number} />
      <span className="min-w-0 flex-1 content-list-title">{localize(lesson.title)}</span>
      {status === 'preview' && (
        <span className="shrink-0 rounded-md bg-accent-soft px-2 py-0.5 text-[11px] font-medium text-accent">
          {translate('lesson.free')}
        </span>
      )}
      {status === 'completed' && typeof testScore === 'number' && (
        <span className="mr-[5px] shrink-0">
          <TestScoreBadge score={testScore} isPassed={isPassingScore(testScore, scoreThreshold)} />
        </span>
      )}
      {status === 'completed' && (
        <span className="sr-only">{translate('coursePage.completed')}</span>
      )}
    </>
  );
};
export default LessonRowContent;
