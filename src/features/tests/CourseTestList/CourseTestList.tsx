'use client';
import { FC, useState } from 'react';
import { useLocale } from '@/providers/locale-provider';
import type { CourseBlock } from '@/mockData/types/course';
import BlockTestsPanel from '@/features/tests/BlockTestsPanel/BlockTestsPanel';
interface CourseTestListProps {
  initialBlockId?: string;
  blocks: CourseBlock[];
  scoreThreshold: number;
}
const CourseTestList: FC<CourseTestListProps> = ({
  blocks,
  scoreThreshold,
  initialBlockId = '',
}) => {
  const { translate } = useLocale();
  const [expandedBlockId, setExpandedBlockId] = useState(initialBlockId);
  const toggleExpandedBlock = (blockId: string) => {
    setExpandedBlockId((currentBlockId) => (currentBlockId === blockId ? '' : blockId));
  };
  if (blocks.length === 0) {
    return <p className="text-sm text-muted-foreground">{translate('tests.noBlocks')}</p>;
  }
  return (
    <div className="flex flex-col gap-2.5">
      {blocks.map((block) => (
        <BlockTestsPanel
          key={block.id}
          block={block}
          scoreThreshold={scoreThreshold}
          isExpanded={block.id === expandedBlockId}
          onToggle={() => toggleExpandedBlock(block.id)}
        />
      ))}
    </div>
  );
};
export default CourseTestList;
