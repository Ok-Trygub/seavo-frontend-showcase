import type { FC } from 'react';

import type { CourseBlock } from '@/mockData/types/course';
import { useLocale } from '@/providers/locale-provider';
interface BlockListHeadingProps {
  block: CourseBlock;
  id: string;
  showStatus?: boolean;
}
const BlockListHeading: FC<BlockListHeadingProps> = ({ block, id, showStatus = false }) => {
  const { translate, localize } = useLocale();
  const statusLabel = {
    completed: 'coursePage.completed',
    locked: 'lesson.locked',
  } as const;
  return (
    <div className="min-w-[min(100%,200px)] flex-1">
      <p className="mb-1 text-[9px] font-bold tracking-widest text-muted-foreground uppercase">
        {translate('coursePage.blockNumber', {
          number: String(block.blockNumber).padStart(2, '0'),
        })}
        {showStatus &&
          (block.status === 'completed' || block.status === 'locked') &&
          ` · ${translate(statusLabel[block.status])}`}
      </p>
      <h3
        id={id}
        className="font-heading text-base font-semibold leading-tight text-(color:--course-block-title) sm:text-lg"
        aria-live="polite"
      >
        {localize(block.title)}
      </h3>
    </div>
  );
};
export default BlockListHeading;
