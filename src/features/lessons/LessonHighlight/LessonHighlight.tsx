import { FC, ReactNode } from 'react';
import { LuInfo, LuLightbulb } from 'react-icons/lu';
import type { IconType } from 'react-icons';
import type { LessonHighlightVariant } from '@/mockData/types/lessonContent';
type LessonHighlightProps = {
  variant: LessonHighlightVariant;
  title: string;
  children: ReactNode;
};
const highlightStylesByVariant: Record<
  LessonHighlightVariant,
  {
    label: string;
    containerClasses: string;
    labelColorClass: string;
    iconBadgeClasses?: string;
    icon?: IconType;
  }
> = {
  tip: {
    label: 'Порада',
    containerClasses:
      'rounded-2xl border border-(--lesson-tip-border) bg-(--lesson-tip-background)',
    labelColorClass: 'text-(--lesson-tip-text)',
    iconBadgeClasses: 'bg-(--lesson-tip-background) text-(--lesson-tip-text)',
    icon: LuLightbulb,
  },
  trap: {
    label: 'Типова помилка',
    containerClasses:
      'rounded-r-2xl border-l-2 border-(--lesson-trap-border) bg-(--lesson-trap-background) bg-(image:--lesson-trap-surface) shadow-(--lesson-trap-shadow)',
    labelColorClass: 'text-(--lesson-trap-text)',
  },
  key: {
    label: 'Важливе',
    containerClasses:
      'rounded-2xl border border-(--lesson-key-border) bg-(--lesson-key-background) bg-(image:--lesson-key-surface) shadow-(--lesson-key-shadow)',
    labelColorClass: 'text-(--lesson-key-text)',
    iconBadgeClasses: 'bg-(--lesson-key-background) text-(--lesson-key-text)',
    icon: LuInfo,
  },
};
const LessonHighlight: FC<LessonHighlightProps> = ({ variant, title, children }) => {
  const {
    label,
    containerClasses,
    labelColorClass,
    iconBadgeClasses,
    icon: HighlightIcon,
  } = highlightStylesByVariant[variant];
  return (
    <div className={`flex gap-3.5 p-4 ${containerClasses}`}>
      {HighlightIcon && iconBadgeClasses && (
        <span className={`grid size-9 shrink-0 place-items-center rounded-lg ${iconBadgeClasses}`}>
          <HighlightIcon className="size-4.5" aria-hidden="true" />
        </span>
      )}
      <div>
        <p className={`mb-1 text-xs font-bold uppercase tracking-[0.08em] ${labelColorClass}`}>
          {label}
        </p>
        <p className="mb-1 font-semibold text-(--lesson-heading)">{title}</p>
        <div className="text-[15px] text-(--lesson-text)">{children}</div>
      </div>
    </div>
  );
};
export default LessonHighlight;
