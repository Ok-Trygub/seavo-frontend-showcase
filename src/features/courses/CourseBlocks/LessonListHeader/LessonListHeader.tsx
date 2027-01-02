import type { FC } from 'react';
import { LuLock } from 'react-icons/lu';

import ButtonLink from '@/components/ButtonLink/ButtonLink';
import PrimaryButton from '@/components/PrimaryButton/PrimaryButton';
import Tooltip from '@/components/Tooltip/Tooltip';
import BlockListHeading from '@/features/learning/BlockListHeading/BlockListHeading';
import { canTakeBlockTest } from '@/mockData/courseRules';
import { platformFeatures } from '@/mockData/platformFeatures';
import type { CourseBlock } from '@/mockData/types/course';
import { useLocale } from '@/providers/locale-provider';
type LessonListHeaderProps = {
  block: CourseBlock;
  scoreThreshold: number;
};
const LessonListHeader: FC<LessonListHeaderProps> = ({ block, scoreThreshold }) => {
  const { locale, translate } = useLocale();
  const showTest = platformFeatures.testsPath && block.status !== 'locked';
  const isBlockTestAvailable = showTest && canTakeBlockTest(block, scoreThreshold);
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-card-border/60 py-3 sm:px-1.5 sm:py-4">
      <BlockListHeading block={block} id="selected-block-title" showStatus />
      {showTest && isBlockTestAvailable && (
        <ButtonLink href={`/${locale}/${platformFeatures.testsPath}?block=${block.id}`}>
          {translate('block.test')}
        </ButtonLink>
      )}
      {showTest && !isBlockTestAvailable && (
        <Tooltip
          text={translate('block.testTooltip', { threshold: scoreThreshold })}
          className="ml-auto"
        >
          <PrimaryButton size="sm" disabled>
            <LuLock className="size-3.5 shrink-0" aria-hidden />
            {translate('block.test')}
          </PrimaryButton>
        </Tooltip>
      )}
    </div>
  );
};
export default LessonListHeader;
