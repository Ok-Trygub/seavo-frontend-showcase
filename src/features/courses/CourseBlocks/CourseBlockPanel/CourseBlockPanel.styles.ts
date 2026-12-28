import type { CourseBlockStatus } from '@/mockData/types/course';
export const expandedBlockClassesByStatus: Record<CourseBlockStatus, string> = {
  completed:
    'border border-(--course-block-border) bg-(--course-block-background) bg-(image:--course-block-volume) shadow-(--course-block-edge-shadow) backdrop-blur-[10px]',
  current:
    'border border-(--course-block-border) bg-(--course-block-background) bg-(image:--course-block-current-volume) shadow-(--course-block-edge-shadow) backdrop-blur-[10px]',
  locked:
    'border border-(--course-block-border) bg-(--course-block-background) bg-(image:--course-block-volume) shadow-(--course-block-edge-shadow) backdrop-blur-[10px] opacity-75',
};
const collapsedBlockBaseClasses =
  'border border-(--tile-glass-border) bg-(--tile-glass-background) bg-(image:--tile-glass-surface) shadow-(--tile-glass-shadow)';
export const collapsedBlockClassesByStatus: Record<CourseBlockStatus, string> = {
  completed: collapsedBlockBaseClasses,
  current: collapsedBlockBaseClasses,
  locked: `${collapsedBlockBaseClasses} opacity-75`,
};
export const blockIndicatorBaseClasses =
  'inline-flex size-7 shrink-0 items-center justify-center rounded-lg text-xs font-semibold';
export const blockIndicatorClassesByStatus: Record<CourseBlockStatus, string> = {
  completed:
    'bg-(image:--course-node-done-background) shadow-(--course-node-done-shadow) text-on-gradient',
  current: 'border-2 border-accent text-accent',
  locked: 'bg-hover text-muted-foreground',
};
