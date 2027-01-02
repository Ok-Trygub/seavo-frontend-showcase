import { type FC, type ReactNode } from 'react';
import { LuLightbulb, LuTriangleAlert } from 'react-icons/lu';

import type { LessonHighlightVariant } from '@/mockData/types/lessonContent';
import { useLocale } from '@/providers/locale-provider';
type LessonHighlightProps = {
  variant: LessonHighlightVariant;
  title: string;
  children: ReactNode;
};
const highlightStylesByVariant = {
  tip: {
    label: 'lesson.tip',
    surface: 'bg-(--lesson-tip-background)',
    accent: 'text-(--lesson-tip-text)',
    icon: LuLightbulb,
  },
  trap: {
    label: 'lesson.commonMistake',
    surface: 'bg-(image:--lesson-trap-surface) [figure+&]:mt-4',
    accent: 'text-(--lesson-trap-text) uppercase',
    icon: LuTriangleAlert,
  },
  key: {
    label: 'lesson.important',
    surface: 'bg-(image:--lesson-key-surface) [figure+&]:mt-4',
    accent: 'text-(--lesson-key-text) uppercase',
    icon: LuLightbulb,
  },
} as const;
const LessonHighlight: FC<LessonHighlightProps> = ({ variant, title, children }) => {
  const { translate } = useLocale();
  const { label, surface, accent, icon: HighlightIcon } = highlightStylesByVariant[variant];
  return (
    <aside
      data-highlight={variant}
      className={`rounded-[14px] px-[19px] py-[17px] shadow-[inset_0_1px_0_rgb(255_255_255/0.06)] ${surface}`}
    >
      <div className="mx-auto max-w-[72ch]">
        <p
          className={`flex font-semibold ${variant === 'tip' ? 'items-center gap-2.5 text-sm' : 'items-end gap-2 text-[13px] leading-4'} ${accent}`}
        >
          <HighlightIcon className={variant === 'tip' ? 'size-4.5' : 'size-4'} aria-hidden />
          {translate(label)}
        </p>
        <p className="mt-2 mb-1 text-[15px] font-semibold text-(--lesson-heading)">{title}</p>
        <div
          className={`leading-[1.65] text-(--lesson-text) ${variant === 'tip' ? 'text-[15px]' : 'text-justify text-[13.5px] sm:text-[14.5px]'}`}
        >
          {children}
        </div>
      </div>
    </aside>
  );
};
export default LessonHighlight;
