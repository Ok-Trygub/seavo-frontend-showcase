'use client';
import ModalDialog from '@/components/ModalDialog/ModalDialog';
import { getBlockTestDetails, isPassingScore, testNotice } from '@/mockData/courseRules';
import { FC, MouseEvent, useState } from 'react';
import { LuCheck, LuChevronDown, LuLock } from 'react-icons/lu';
import PrimaryButton from '@/components/PrimaryButton/PrimaryButton';
import TestScoreBadge from '@/components/TestScoreBadge/TestScoreBadge';
import Tooltip from '@/components/Tooltip/Tooltip';
import { useLocale } from '@/providers/locale-provider';
import type { CourseBlock } from '@/mockData/types/course';
import LessonTestRow from '@/features/tests/LessonTestRow/LessonTestRow';
interface BlockTestsPanelProps {
  block: CourseBlock;
  scoreThreshold: number;
  isExpanded: boolean;
  onToggle: () => void;
}
const BlockTestsPanel: FC<BlockTestsPanelProps> = ({
  block,
  scoreThreshold,
  isExpanded,
  onToggle,
}) => {
  const [notice, setNotice] = useState<string | null>(null);
  const { locale, translate, localize } = useLocale();
  const { completedTestCount, averageScore, hasPassedBlockTest, isBlockTestUnlocked, title } =
    getBlockTestDetails(block, scoreThreshold);
  const blockTitle = localize(title);
  const preventBlockToggle = (event: MouseEvent<HTMLSpanElement>) => event.stopPropagation();
  const handleBlockToggleClick = (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    onToggle();
  };
  return (
    <div
      className={`rounded-2xl border ${isExpanded ? 'border-(--tests-panel-border) bg-(--tests-panel-background) bg-(image:--tests-panel-volume) shadow-(--tests-panel-edge-shadow) backdrop-blur-[10px]' : 'border-(--tile-glass-border) bg-(--tile-glass-background) bg-(image:--tile-glass-surface) shadow-(--tile-glass-shadow)'}`}
    >
      <div
        onClick={onToggle}
        className="flex w-full cursor-pointer items-center gap-4 rounded-2xl p-4 text-left transition-colors duration-200 hover:bg-(--course-block-hover)"
      >
        <span
          className={`flex size-8 shrink-0 items-center justify-center rounded-lg text-[13px] font-semibold ${hasPassedBlockTest ? 'bg-(image:--course-node-done-background) text-on-gradient' : 'border border-accent-border bg-accent-soft text-accent'}`}
        >
          {hasPassedBlockTest ? (
            <LuCheck className="size-4" aria-hidden="true" />
          ) : (
            block.blockNumber
          )}
        </span>

        <span className="flex min-w-0 flex-col">
          <span className="truncate text-[12.5px] font-semibold text-foreground uppercase">
            {blockTitle}
          </span>
          <span className="mt-0.5 text-[12px] text-muted-foreground">
            {completedTestCount > 0
              ? translate('tests.testsDone', {
                  done: completedTestCount,
                  total: block.lessonsTotal,
                })
              : translate('tests.testsCount', { count: block.lessonsTotal })}
          </span>
        </span>

        <span className="ml-auto flex shrink-0 items-center gap-3">
          {isExpanded && (
            <span onClick={preventBlockToggle} className="flex items-center">
              {isBlockTestUnlocked ? (
                <PrimaryButton size="sm" onClick={() => setNotice(testNotice?.[locale] ?? null)}>
                  {translate('block.test')}
                </PrimaryButton>
              ) : (
                <Tooltip text={translate('block.testTooltip', { threshold: scoreThreshold })}>
                  <PrimaryButton size="sm" disabled>
                    <LuLock className="size-3.5" aria-hidden="true" />
                    {translate('block.test')}
                  </PrimaryButton>
                </Tooltip>
              )}
            </span>
          )}

          {averageScore === null ? (
            <span className="w-12 text-center text-muted-foreground">—</span>
          ) : (
            <TestScoreBadge
              score={averageScore}
              isPassed={isPassingScore(averageScore, scoreThreshold)}
            />
          )}

          <button
            type="button"
            onClick={handleBlockToggleClick}
            aria-expanded={isExpanded}
            aria-label={blockTitle}
            className="cursor-pointer"
          >
            <LuChevronDown
              className={`size-4 shrink-0 text-muted-foreground transition-transform ${isExpanded ? 'rotate-180' : ''}`}
              aria-hidden="true"
            />
          </button>
        </span>
      </div>

      {notice && (
        <ModalDialog title={blockTitle} icon={LuCheck} onClose={() => setNotice(null)}>
          <p className="mt-4 text-center text-accent">{block.testScore}%</p>
          <p className="mt-3 text-center text-xs">{notice}</p>
        </ModalDialog>
      )}
      {isExpanded && (
        <div className="px-4 pb-4">
          <ul className="flex flex-col rounded-xl border border-(--tests-layer-border) bg-(--tests-layer-background) bg-(image:--tests-layer-gradient) shadow-(--tests-layer-shadow) px-4 py-3">
            {block.lessons.map((lesson) => (
              <LessonTestRow key={lesson.id} lesson={lesson} scoreThreshold={scoreThreshold} />
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};
export default BlockTestsPanel;
