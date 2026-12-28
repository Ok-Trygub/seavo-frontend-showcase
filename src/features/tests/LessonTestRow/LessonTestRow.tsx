'use client';
import ModalDialog from '@/components/ModalDialog/ModalDialog';
import { getLessonTestTitle, isPassingScore, testNotice } from '@/mockData/courseRules';
import { FC, useState, useRef, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { LuLock, LuClipboardCheck } from 'react-icons/lu';
import TestScoreBadge from '@/components/TestScoreBadge/TestScoreBadge';
import SecondaryButton from '@/components/SecondaryButton/SecondaryButton';
import Tooltip from '@/components/Tooltip/Tooltip';
import { useLocale } from '@/providers/locale-provider';
import type { Lesson } from '@/mockData/types/course';
interface LessonTestRowProps {
  lesson: Lesson;
  scoreThreshold: number;
}
const LessonTestRow: FC<LessonTestRowProps> = ({ lesson, scoreThreshold }) => {
  const row = useRef<HTMLLIElement>(null);
  const selected = useSearchParams().get('lesson') === lesson.id;
  useEffect(() => {
    if (selected) row.current?.scrollIntoView({ block: 'center' });
  }, [selected]);
  const [notice, setNotice] = useState<string | null>(null);
  const { locale, translate, localize } = useLocale();
  const title = localize(getLessonTestTitle(lesson));
  const isLessonLocked = lesson.status === 'locked';
  const hasTestScore = typeof lesson.testScore === 'number';
  const hasPassedLessonTest = isPassingScore(lesson.testScore, scoreThreshold);
  return (
    <li
      ref={row}
      aria-current={selected ? 'true' : undefined}
      id={`test-${lesson.id}`}
      className={`scroll-mt-28 aria-[current=true]:bg-accent-soft aria-[current=true]:ring-1 aria-[current=true]:ring-accent-border flex items-center gap-3 rounded-lg px-1.5 py-2 text-[14px] ${isLessonLocked ? 'opacity-55' : 'transition-colors hover:bg-(--tests-layer-hover)'}`}
    >
      <span className="w-6 shrink-0 text-[12px] text-muted-foreground tabular-nums">
        {lesson.number}
      </span>

      <span className="min-w-0 flex-1 truncate text-foreground">{title}</span>

      <span className="flex w-26 shrink-0 justify-center">
        {hasTestScore && (
          <TestScoreBadge score={lesson.testScore ?? 0} isPassed={hasPassedLessonTest} />
        )}
      </span>

      <span className="flex w-24 shrink-0 justify-end">
        {isLessonLocked ? (
          <Tooltip text={translate('tests.lockedLesson')}>
            <LuLock className="size-4 text-muted-foreground" aria-hidden="true" />
          </Tooltip>
        ) : (
          <SecondaryButton
            onClick={() => setNotice(testNotice?.[locale] ?? null)}
            size="xs"
            variant={hasTestScore ? 'glass' : 'tinted'}
            className="w-full"
          >
            {translate(hasTestScore ? 'tests.retake' : 'tests.take')}
          </SecondaryButton>
        )}
      </span>
      {notice && (
        <ModalDialog title={title} icon={LuClipboardCheck} onClose={() => setNotice(null)}>
          {hasTestScore && <p className="mt-4 text-center text-accent">{lesson.testScore}%</p>}
          <p className="mt-3 text-center text-xs">{notice}</p>
        </ModalDialog>
      )}
    </li>
  );
};
export default LessonTestRow;
