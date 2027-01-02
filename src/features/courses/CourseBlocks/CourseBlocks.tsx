'use client';
import type { FC } from 'react';

import LessonListHeader from '@/features/courses/CourseBlocks/LessonListHeader/LessonListHeader';
import LessonRow from '@/features/courses/CourseBlocks/LessonRow/LessonRow';
import CourseBlockSelector from '@/features/learning/CourseBlockSelector/CourseBlockSelector';
import { useSelectedCourseBlock } from '@/hooks/useSelectedCourseBlock/useSelectedCourseBlock';
import type { CourseBlock } from '@/mockData/types/course';
type CourseBlocksProps = {
  courseId: string;
  blocks: CourseBlock[];
  scoreThreshold: number;
  requestedBlockId?: string;
};
const CourseBlocks: FC<CourseBlocksProps> = ({
  courseId,
  blocks,
  scoreThreshold,
  requestedBlockId,
}) => {
  const { selectedBlock, navigateToBlock } = useSelectedCourseBlock(blocks, requestedBlockId);
  if (!selectedBlock) return null;
  return (
    <div className="grid min-w-0 grid-cols-1 gap-[26px]">
      <CourseBlockSelector
        mode={{ variant: 'lessons' }}
        blocks={blocks}
        selectedBlockId={selectedBlock.id}
        onSelect={navigateToBlock}
      />
      <section
        id="course-block-lessons"
        aria-labelledby="selected-block-title"
        className="glass-panel-soft rounded-2xl px-2.5 py-1 sm:px-4"
      >
        <LessonListHeader block={selectedBlock} scoreThreshold={scoreThreshold} />
        <ul className="divide-y divide-card-border/60">
          {selectedBlock.lessons.map((lesson) => (
            <LessonRow
              key={lesson.id}
              courseId={courseId}
              lesson={lesson}
              scoreThreshold={scoreThreshold}
            />
          ))}
        </ul>
      </section>
    </div>
  );
};
export default CourseBlocks;
