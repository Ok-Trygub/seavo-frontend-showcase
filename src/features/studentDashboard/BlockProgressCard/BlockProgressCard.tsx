'use client';
import { FC } from 'react';
import { useRouter } from 'next/navigation';
import ProgressBar from '@/components/ProgressBar/ProgressBar';
import SecondaryButton from '@/components/SecondaryButton/SecondaryButton';
import { useLocale } from '@/providers/locale-provider';
import type { CourseBlock } from '@/mockData/types/course';
type BlockProgressCardProps = {
  courseId: string;
  block: CourseBlock;
};
const BlockProgressCard: FC<BlockProgressCardProps> = ({ courseId, block }) => {
  const { locale, translate, localize } = useLocale();
  const router = useRouter();
  const isBlockCompleted = block.status === 'completed';
  const blockProgressPercent =
    block.lessonsTotal > 0 ? (block.lessonsDone / block.lessonsTotal) * 100 : 0;
  const blockDestination = isBlockCompleted
    ? `/${locale}/courses/${courseId}`
    : `/${locale}/courses/${courseId}/lessons/${block.currentLessonId}`;
  return (
    <div className="relative grid grid-cols-[minmax(0,1fr)_auto] grid-rows-[1fr_auto] items-center gap-3 rounded-2xl border border-(--tile-glass-border) bg-(--tile-glass-background) bg-(image:--tile-glass-surface) shadow-(--tile-glass-shadow) p-4">
      {isBlockCompleted && (
        <span className="archive-gradient absolute top-3 right-3 rounded-xl px-2 py-1 text-[8px] font-bold uppercase tracking-[0.05em]">
          {translate('course.archivedBadge')}
        </span>
      )}
      <div className={isBlockCompleted ? 'col-span-2 pr-16' : 'min-w-0'}>
        <h3 className="text-sm font-semibold text-foreground">{localize(block.title)}</h3>
        <p className="mt-1 text-[13px] text-muted-foreground">
          {isBlockCompleted
            ? translate('block.completedTest', { score: block.testScore ?? 0 })
            : translate('block.lessonsDone', {
                done: block.lessonsDone,
                total: block.lessonsTotal,
              })}
        </p>
      </div>
      <div className={isBlockCompleted ? 'min-w-0' : 'col-span-2 row-start-2'}>
        <ProgressBar
          segmented
          value={isBlockCompleted ? 100 : blockProgressPercent}
          gradient={isBlockCompleted ? 'blockTeal' : 'blockBrand'}
        />
      </div>
      <SecondaryButton
        size="xs"
        variant="tinted"
        className={
          isBlockCompleted ? 'col-start-2 row-start-2' : 'col-start-2 row-start-1 self-start'
        }
        onClick={() => router.push(blockDestination)}
      >
        {translate(isBlockCompleted ? 'block.retake' : 'continue.action')}
      </SecondaryButton>
    </div>
  );
};
export default BlockProgressCard;
