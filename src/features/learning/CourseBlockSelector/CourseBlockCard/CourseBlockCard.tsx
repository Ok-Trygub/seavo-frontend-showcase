import { type FC, useEffect, useRef } from 'react';

import IconBadge from '@/components/IconBadge/IconBadge';
import BlockStatusIndicator from '@/features/learning/CourseBlockSelector/CourseBlockCard/BlockStatusIndicator/BlockStatusIndicator';
import {
  blockCardBaseClasses,
  blockCardSelectionClasses,
  courseBlockIcons,
} from '@/features/learning/CourseBlockSelector/CourseBlockCard/CourseBlockCard.styles';
import type { BlockProgressMode } from '@/features/learning/CourseBlockSelector/CourseBlockSelector.types';
import { isPassingScore } from '@/mockData/courseRules';
import type { CourseBlock } from '@/mockData/types/course';
import { useLocale } from '@/providers/locale-provider';
type CourseBlockCardProps = {
  block: CourseBlock;
  isSelected: boolean;
  onSelect: () => void;
  mode: BlockProgressMode;
};
const CourseBlockCard: FC<CourseBlockCardProps> = ({ block, isSelected, onSelect, mode }) => {
  const { translate, localize } = useLocale();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const isTestMode = mode.variant === 'tests';
  const isCompleted = isTestMode
    ? isPassingScore(block.testScore, mode.passingScore)
    : block.status === 'completed';
  const completedCount = isTestMode
    ? block.lessons.filter((lesson) => lesson.testScore !== undefined).length
    : block.lessonsDone;
  const { icon: BlockIcon, color, tone, size = 28 } = courseBlockIcons[block.icon ?? 'book'];
  const title = localize(block.title);
  useEffect(() => {
    const button = buttonRef.current;
    const scrollContainer = button?.parentElement;
    if (
      !isSelected ||
      !button ||
      !scrollContainer ||
      scrollContainer.scrollWidth <= scrollContainer.clientWidth
    )
      return;
    const buttonBounds = button.getBoundingClientRect();
    const containerBounds = scrollContainer.getBoundingClientRect();
    if (buttonBounds.left < containerBounds.left || buttonBounds.right > containerBounds.right) {
      scrollContainer.scrollBy({ left: buttonBounds.left - containerBounds.left });
    }
  }, [isSelected]);
  return (
    <button
      ref={buttonRef}
      type="button"
      data-course-block=""
      aria-pressed={isSelected}
      aria-controls={isTestMode ? 'course-block-tests' : 'course-block-lessons'}
      onClick={onSelect}
      className={`${blockCardBaseClasses} ${isSelected ? blockCardSelectionClasses.selected : blockCardSelectionClasses.unselected}`}
    >
      <IconBadge tone={tone} className={`size-10 rounded-xl sm:size-11 ${color}`}>
        <BlockIcon size={size} />
      </IconBadge>
      <span className="flex min-w-0 flex-1 flex-col self-stretch gap-2.5">
        <span
          className={`flex items-center justify-between text-[10px] font-bold tracking-widest uppercase ${isSelected ? 'text-accent' : 'text-muted-foreground'}`}
        >
          {translate('coursePage.blockNumber', {
            number: String(block.blockNumber).padStart(2, '0'),
          })}
          {isCompleted && <BlockStatusIndicator />}
        </span>
        <span className="flex-1 text-sm leading-snug font-semibold">{title}</span>
        <span className="text-[13px] text-muted-foreground">
          {translate(isTestMode ? 'tests.testsDone' : 'coursePage.lessonCount', {
            done: completedCount,
            total: block.lessonsTotal,
          })}
        </span>
      </span>
    </button>
  );
};
export default CourseBlockCard;
