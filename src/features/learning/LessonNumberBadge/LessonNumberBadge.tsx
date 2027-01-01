import type { FC, ReactNode } from 'react';
interface LessonNumberBadgeProps {
  number: number;
  isCompact?: boolean;
  children?: ReactNode;
}
const LessonNumberBadge: FC<LessonNumberBadgeProps> = ({ number, isCompact, children }) => {
  const badge = (
    <span
      className={`lesson-number grid ${isCompact ? 'size-[30px]' : 'size-7'} place-items-center rounded-lg bg-current/5 bg-(image:--card-surface-gradient) text-[13px] font-semibold text-muted-foreground tabular-nums shadow-[inset_0_1px_3px_var(--card-border),0_2px_5px_-3px_rgb(0_0_0/0.18)] transition-colors duration-200 group-hover/lesson:bg-accent-border group-hover/lesson:text-accent`}
    >
      {children ?? String(number).padStart(2, '0')}
    </span>
  );
  return isCompact ? (
    badge
  ) : (
    <span className="-mr-0.5 grid w-8 shrink-0 place-items-center sm:w-9">{badge}</span>
  );
};
export default LessonNumberBadge;
