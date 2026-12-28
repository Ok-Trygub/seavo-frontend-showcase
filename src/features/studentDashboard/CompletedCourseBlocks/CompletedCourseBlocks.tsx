'use client';
import { FC, useState } from 'react';
import { LuChevronDown } from 'react-icons/lu';
import BlockProgressCard from '@/features/studentDashboard/BlockProgressCard/BlockProgressCard';
import { useLocale } from '@/providers/locale-provider';
import type { CourseDetail } from '@/mockData/types/course';
interface CompletedCourseBlocksProps {
  course: CourseDetail;
}
const CompletedCourseBlocks: FC<CompletedCourseBlocksProps> = ({ course }) => {
  const { translate } = useLocale();
  const [isCompletedListExpanded, setIsCompletedListExpanded] = useState(false);
  const completedBlocks = course.blocks.filter((block) => block.status === 'completed');
  if (completedBlocks.length === 0) {
    return null;
  }
  return (
    <section>
      <button
        type="button"
        onClick={() => setIsCompletedListExpanded((wasExpanded) => !wasExpanded)}
        aria-expanded={isCompletedListExpanded}
        className="flex cursor-pointer items-center gap-2 text-xs font-medium uppercase tracking-[0.08em] text-muted-foreground transition-colors hover:text-foreground"
      >
        <p>{translate('home.completed')}</p>
        <LuChevronDown
          className={`ml-auto size-4 transition-transform ${isCompletedListExpanded ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>
      {isCompletedListExpanded && (
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {completedBlocks.map((block) => (
            <BlockProgressCard key={block.id} courseId={course.id} block={block} />
          ))}
        </div>
      )}
    </section>
  );
};
export default CompletedCourseBlocks;
