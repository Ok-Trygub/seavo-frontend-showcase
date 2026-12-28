'use client';
import { canTakeBlockTest, showShopAction } from '@/mockData/courseRules';
import { useRouter } from 'next/navigation';
import { FC, MouseEvent } from 'react';
import { LuChevronDown, LuLock, LuShoppingCart } from 'react-icons/lu';
import PrimaryButton from '@/components/PrimaryButton/PrimaryButton';
import Tooltip from '@/components/Tooltip/Tooltip';
import { useLocale } from '@/providers/locale-provider';
import type { CourseBlock as CourseBlockData } from '@/mockData/types/course';
import LessonRow from '@/features/courses/CourseBlocks/LessonRow/LessonRow';
import LessonsTableHeader from '@/features/courses/CourseBlocks/LessonsTableHeader/LessonsTableHeader';
import {
  expandedBlockClassesByStatus,
  collapsedBlockClassesByStatus,
} from '@/features/courses/CourseBlocks/CourseBlockPanel/CourseBlockPanel.styles';
import BlockStatusIndicator from '@/features/courses/CourseBlocks/BlockStatusIndicator/BlockStatusIndicator';
type CourseBlockPanelProps = {
  courseId: string;
  block: CourseBlockData;
  isLast: boolean;
  scoreThreshold: number;
  isExpanded: boolean;
  onToggle: () => void;
};
const CourseBlockPanel: FC<CourseBlockPanelProps> = ({
  courseId,
  block,
  isLast,
  scoreThreshold,
  isExpanded,
  onToggle,
}) => {
  const router = useRouter();
  const { locale, translate, localize } = useLocale();
  const isBlockLocked = block.status === 'locked';
  const isBlockTestUnlocked = canTakeBlockTest(block, scoreThreshold);
  const preventBlockToggle = (event: MouseEvent<HTMLSpanElement>) => event.stopPropagation();
  const handleBlockToggleClick = (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    onToggle();
  };
  return (
    <div className="flex gap-3">
      <div
        className={`flex flex-col items-center pt-2 ${!isLast ? "after:mt-1 after:w-0.5 after:flex-1 after:rounded-full after:bg-border after:content-['']" : ''}`}
      >
        <BlockStatusIndicator block={block} />
      </div>

      <div
        className={`mb-3 min-w-0 flex-1 rounded-2xl ${isExpanded ? expandedBlockClassesByStatus[block.status] : collapsedBlockClassesByStatus[block.status]}`}
      >
        <div
          onClick={onToggle}
          className="flex w-full cursor-pointer items-center gap-4 rounded-2xl p-4 text-left transition-colors duration-200 hover:bg-(--course-block-hover)"
        >
          <span className="min-w-0 flex-1">
            <span
              className={`block truncate text-[12.5px] font-semibold uppercase ${isBlockLocked ? 'text-(--course-locked-title)' : 'text-foreground'}`}
            >
              {localize(block.title)}
            </span>
            <span className="mt-0.5 block text-[12px] text-muted-foreground">
              {translate('block.lessonsCount', { count: block.lessonsTotal })}
            </span>
          </span>

          {isExpanded && (
            <span
              onClick={preventBlockToggle}
              className="flex flex-wrap items-center justify-end gap-2"
            >
              {isBlockLocked ? (
                <button
                  disabled={!showShopAction}
                  type="button"
                  className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-border px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:bg-hover hover:text-foreground"
                >
                  {showShopAction ? (
                    <LuShoppingCart className="size-4" aria-hidden="true" />
                  ) : (
                    <LuLock className="size-4" aria-hidden="true" />
                  )}
                  {translate(showShopAction ? 'block.openInShop' : 'lesson.locked')}
                </button>
              ) : (
                <>
                  {isBlockTestUnlocked ? (
                    <PrimaryButton
                      size="sm"
                      onClick={() => router.push(`/${locale}/tests?block=${block.id}`)}
                    >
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
                </>
              )}
            </span>
          )}

          <button
            type="button"
            onClick={handleBlockToggleClick}
            aria-expanded={isExpanded}
            aria-label={localize(block.title)}
            className="cursor-pointer"
          >
            <LuChevronDown
              className={`size-4 shrink-0 text-muted-foreground transition-transform ${isExpanded ? 'rotate-180' : ''}`}
              aria-hidden="true"
            />
          </button>
        </div>

        {isExpanded && (
          <div className="px-4 pb-4">
            <div className="rounded-xl border border-(--tests-layer-border) bg-(--tests-layer-background) bg-(image:--tests-layer-gradient) shadow-(--tests-layer-shadow) px-4 py-3">
              <LessonsTableHeader />
              <ul className="flex flex-col">
                {block.lessons.map((lesson) => (
                  <LessonRow
                    key={lesson.id}
                    courseId={courseId}
                    lesson={lesson}
                    scoreThreshold={scoreThreshold}
                  />
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
export default CourseBlockPanel;
