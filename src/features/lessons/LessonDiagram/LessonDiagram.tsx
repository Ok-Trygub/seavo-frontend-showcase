import { FC, ReactNode } from 'react';
type LessonDiagramProps = {
  children: ReactNode;
  caption: ReactNode;
  hoverAnimated?: boolean;
};
const LessonDiagram: FC<LessonDiagramProps> = ({ children, caption, hoverAnimated }) => {
  return (
    <figure className="my-2 rounded-2xl border border-(--lesson-inner-card-border) bg-(--lesson-inner-card-background) p-4">
      <div className="overflow-x-auto rounded-xl border border-[#d8e1ec] bg-[#eef3f8] p-4">
        {children}
      </div>
      <figcaption className="mt-3 text-center text-[13px] leading-relaxed text-(--lesson-muted)">
        {caption}
        {hoverAnimated && (
          <span className="group relative ml-1.5 inline-grid size-5 cursor-help place-items-center rounded-full border border-(--lesson-inner-card-border) bg-(--lesson-inner-card-background) align-middle text-[11px] font-bold text-(--lesson-value)">
            ✦
            <span className="pointer-events-none absolute bottom-[calc(100%+0.5rem)] left-1/2 z-10 w-max max-w-72 -translate-x-1/2 rounded-lg border border-(--lesson-tooltip-border) bg-(--lesson-tooltip-background) bg-(image:--lesson-tooltip-surface) px-3 py-2 text-[12px] text-(--lesson-text) opacity-0 shadow-(--lesson-tooltip-shadow) backdrop-blur-[10px] transition-opacity group-hover:opacity-100">
              Зображення містить анімацію — наведіть, щоб відтворити
            </span>
          </span>
        )}
      </figcaption>
    </figure>
  );
};
export default LessonDiagram;
