'use client';
import { FC, useState } from 'react';
import type { CourseBlock as CourseBlockData } from '@/mockData/types/course';
import CourseBlockPanel from '@/features/courses/CourseBlocks/CourseBlockPanel/CourseBlockPanel';
type CourseBlocksProps = {
  courseId: string;
  blocks: CourseBlockData[];
  scoreThreshold: number;
  expandedBlockId?: string;
};
const CourseBlocks: FC<CourseBlocksProps> = ({
  courseId,
  blocks,
  scoreThreshold,
  expandedBlockId,
}) => {
  const [openBlockId, setOpenBlockId] = useState(expandedBlockId ?? null);
  return (
    <div className="flex flex-col mt-4">
      {blocks.map((block) => (
        <CourseBlockPanel
          key={block.id}
          courseId={courseId}
          block={block}
          isLast={block.blockNumber === blocks.length}
          scoreThreshold={scoreThreshold}
          isExpanded={block.id === openBlockId}
          onToggle={() =>
            setOpenBlockId((currentBlockId) => (currentBlockId === block.id ? null : block.id))
          }
        />
      ))}
    </div>
  );
};
export default CourseBlocks;
