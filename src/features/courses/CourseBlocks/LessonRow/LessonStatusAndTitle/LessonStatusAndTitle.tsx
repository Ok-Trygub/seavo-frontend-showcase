import { isPassingScore } from '@/mockData/courseRules';
import { FC } from 'react';
import { LuCheck, LuLock } from 'react-icons/lu';
import TestScoreBadge from '@/components/TestScoreBadge/TestScoreBadge';
import { useLocale } from '@/providers/locale-provider';
import type { Lesson } from '@/mockData/types/course';
type LessonStatusAndTitleProps = {
  lesson: Lesson;
  scoreThreshold: number;
};
const LessonStatusAndTitle: FC<LessonStatusAndTitleProps> = ({ lesson, scoreThreshold }) => {
  const { translate, localize } = useLocale();
  const { status } = lesson;
  const isLessonCompleted = status === 'completed';
  const isCurrentLesson = status === 'current';
  const isLessonLocked = status === 'locked';
  const lessonTitleColorClass =
    isCurrentLesson || isLessonCompleted ? 'text-foreground' : 'text-muted-foreground';
  const renderLessonStatus = () => {
    if (isLessonCompleted) {
      return <LuCheck className="size-4 shrink-0 text-(--course-status-done)" aria-hidden="true" />;
    }
    if (isLessonLocked) {
      return (
        <LuLock
          className="size-4 shrink-0 text-muted-foreground"
          aria-label={translate('lesson.locked')}
        />
      );
    }
    if (isCurrentLesson) {
      return (
        <span className="shrink-0 text-[11px] font-bold text-(--course-status-current)">
          {translate('lesson.current')}
        </span>
      );
    }
    return null;
  };
  const completedLessonScore = isLessonCompleted ? lesson.testScore : undefined;
  return (
    <>
      <span className="w-6 shrink-0 text-[12px] text-(--course-lesson-number) tabular-nums">
        {lesson.number}
      </span>
      <span className={`min-w-0 flex-1 truncate font-semibold ${lessonTitleColorClass}`}>
        {localize(lesson.title)}
      </span>
      {status === 'preview' && (
        <span className="shrink-0 rounded-md bg-accent-soft px-2 py-0.5 text-[11px] font-medium text-accent">
          {translate('lesson.free')}
        </span>
      )}
      <span className="flex w-24 shrink-0 justify-center">
        {typeof completedLessonScore === 'number' && (
          <TestScoreBadge
            score={completedLessonScore}
            isPassed={isPassingScore(completedLessonScore, scoreThreshold)}
          />
        )}
      </span>
      <span className="ml-5 flex w-20 shrink-0 items-center justify-center">
        {renderLessonStatus()}
      </span>
    </>
  );
};
export default LessonStatusAndTitle;
