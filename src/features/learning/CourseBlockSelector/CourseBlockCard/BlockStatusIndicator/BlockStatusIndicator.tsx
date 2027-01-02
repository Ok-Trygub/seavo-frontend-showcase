import type { FC } from 'react';
import { LuCircleCheck } from 'react-icons/lu';

import Tooltip from '@/components/Tooltip/Tooltip';
import { useLocale } from '@/providers/locale-provider';
const BlockStatusIndicator: FC = () => {
  const { translate } = useLocale();
  const label = translate('coursePage.blockCompleted');
  return (
    <Tooltip
      text={label}
      placement="aboveIcon"
      width="content"
      className="inline-flex shrink-0 normal-case tracking-normal"
    >
      <LuCircleCheck role="img" aria-label={label} className="size-4 text-success" />
    </Tooltip>
  );
};
export default BlockStatusIndicator;
