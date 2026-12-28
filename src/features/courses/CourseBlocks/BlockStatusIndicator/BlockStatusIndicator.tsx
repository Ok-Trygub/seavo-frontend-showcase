import React, { FC } from 'react';
import {
  blockIndicatorBaseClasses,
  blockIndicatorClassesByStatus,
} from '@/features/courses/CourseBlocks/CourseBlockPanel/CourseBlockPanel.styles';
import { LuCheck, LuLock } from 'react-icons/lu';
import type { CourseBlock as CourseBlockData } from '@/mockData/types/course';
type BlockStatusIndicatorProps = {
  block: CourseBlockData;
};
const BlockStatusIndicator: FC<BlockStatusIndicatorProps> = ({ block }) => {
  const { status, blockNumber } = block;
  if (status === 'completed') {
    return (
      <span className={`${blockIndicatorBaseClasses} ${blockIndicatorClassesByStatus.completed}`}>
        <LuCheck className="size-4" aria-hidden="true" />
      </span>
    );
  }
  if (status === 'current') {
    return (
      <span className={`${blockIndicatorBaseClasses} ${blockIndicatorClassesByStatus.current}`}>
        {blockNumber}
      </span>
    );
  }
  return (
    <span className={`${blockIndicatorBaseClasses} ${blockIndicatorClassesByStatus.locked}`}>
      <LuLock className="size-4" aria-hidden="true" />
    </span>
  );
};
export default BlockStatusIndicator;
