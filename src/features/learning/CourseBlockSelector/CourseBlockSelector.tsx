import type { FC } from 'react';

import CourseBlockCard from '@/features/learning/CourseBlockSelector/CourseBlockCard/CourseBlockCard';
import type { BlockProgressMode } from '@/features/learning/CourseBlockSelector/CourseBlockSelector.types';
import type { CourseBlock } from '@/mockData/types/course';
interface CourseBlockSelectorProps {
  blocks: CourseBlock[];
  selectedBlockId: string;
  onSelect: (blockId: string) => void;
  mode: BlockProgressMode;
}
const CourseBlockSelector: FC<CourseBlockSelectorProps> = ({
  blocks,
  selectedBlockId,
  onSelect,
  mode,
}) => (
  <div
    className={`flex snap-x snap-mandatory gap-4 overflow-x-auto py-1 [scrollbar-width:none] sm:grid sm:grid-cols-2 sm:overflow-visible ${blocks.length === 3 ? 'xl:grid-cols-3' : 'xl:grid-cols-4'} [&::-webkit-scrollbar]:hidden`}
  >
    {blocks.map((block) => (
      <CourseBlockCard
        key={block.id}
        block={block}
        mode={mode}
        isSelected={selectedBlockId === block.id}
        onSelect={() => onSelect(block.id)}
      />
    ))}
  </div>
);
export default CourseBlockSelector;
