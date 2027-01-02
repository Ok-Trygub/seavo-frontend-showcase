'use client';
import { type FC, type ReactNode, useRef, useState } from 'react';
import { LuMaximize2, LuMousePointerClick } from 'react-icons/lu';

import SecondaryButton from '@/components/SecondaryButton/SecondaryButton';
import Tooltip from '@/components/Tooltip/Tooltip';
import LessonDiagramDialog from '@/features/lessons/LessonDiagram/LessonDiagramDialog/LessonDiagramDialog';
import type { DiagramAnimation } from '@/mockData/types/lessonContent';
import { useLocale } from '@/providers/locale-provider';
type LessonDiagramProps = {
  children: ReactNode;
  caption: ReactNode;
  animation?: DiagramAnimation;
};
const LessonDiagram: FC<LessonDiagramProps> = ({ children, caption, animation }) => {
  const [previewHeight, setPreviewHeight] = useState<number | null>(null);
  const { translate } = useLocale();
  const previewRef = useRef<HTMLDivElement>(null);
  const animationHint = translate('lesson.animationHint');
  return (
    <figure className="mx-auto grid grid-cols-[minmax(0,1fr)_auto] items-start w-full max-w-[620px] min-w-0 rounded-2xl border border-(--tile-glass-border) bg-(--tile-glass-background) bg-(image:--tile-glass-surface) p-[7px] shadow-(--tile-glass-shadow)">
      <div
        ref={previewRef}
        style={{ height: previewHeight ?? undefined }}
        className="col-span-2 overflow-x-auto rounded-[13px] bg-white p-1.5"
      >
        {previewHeight === null && children}
      </div>
      {previewHeight !== null && (
        <LessonDiagramDialog onClose={() => setPreviewHeight(null)}>{children}</LessonDiagramDialog>
      )}
      <div className="col-start-2 row-start-2 flex gap-1.5 pt-3 pr-2 pb-1.5 sm:pr-3">
        {animation === 'interactive' && (
          <Tooltip text={animationHint} placement="topOffset" width="compact">
            <SecondaryButton
              variant="tinted"
              className="size-8 p-0!"
              aria-label={animationHint}
              onClick={(event) => event.currentTarget.focus()}
            >
              <LuMousePointerClick className="size-4" aria-hidden />
            </SecondaryButton>
          </Tooltip>
        )}
        <Tooltip text={translate('lesson.enlargeDiagram')} placement="top" width="content">
          <SecondaryButton
            variant="tinted"
            className="size-8 p-0!"
            aria-label={translate('lesson.enlargeDiagram')}
            aria-haspopup="dialog"
            onClick={() => setPreviewHeight(previewRef.current?.offsetHeight ?? 0)}
          >
            <LuMaximize2 className="size-4" aria-hidden />
          </SecondaryButton>
        </Tooltip>
      </div>
      <figcaption className="col-start-1 row-start-2 px-2 pt-3 pb-1.5 text-[13px] leading-[1.65] wrap-anywhere text-(--lesson-text) sm:px-3">
        {caption}
      </figcaption>
    </figure>
  );
};
export default LessonDiagram;
