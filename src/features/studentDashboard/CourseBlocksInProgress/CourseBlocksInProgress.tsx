'use client';
import { FC } from 'react';
import BlockProgressCard from '@/features/studentDashboard/BlockProgressCard/BlockProgressCard';
import { useLocale } from '@/providers/locale-provider';
import type { CourseDetail } from '@/mockData/types/course';
interface CourseBlocksInProgressProps {
  course: CourseDetail;
}
const CourseBlocksInProgress: FC<CourseBlocksInProgressProps> = ({ course }) => {
  const { translate } = useLocale();
  const blocksInProgress = course.blocks.filter((block) => block.status === 'current');
  if (blocksInProgress.length === 0) {
    return null;
  }
  return (
    <section>
      <h2 className="mb-3 text-xs font-medium uppercase tracking-[0.08em] text-muted-foreground">
        {translate('home.inProgress')}
      </h2>
      <div className="grid gap-3 sm:grid-cols-2">
        {blocksInProgress.map((block) => (
          <BlockProgressCard key={block.id} courseId={course.id} block={block} />
        ))}
      </div>
    </section>
  );
};
export default CourseBlocksInProgress;
