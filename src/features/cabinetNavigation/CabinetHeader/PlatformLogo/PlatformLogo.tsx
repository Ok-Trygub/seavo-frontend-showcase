'use client';
import { type FC } from 'react';
import { LuAnchor } from 'react-icons/lu';

import IconBadge from '@/components/IconBadge/IconBadge';
import { useLocale } from '@/providers/locale-provider';
const PlatformLogo: FC = () => {
  const { translate } = useLocale();
  return (
    <div className="flex items-center gap-3">
      <IconBadge variant="gradient">
        <LuAnchor className="size-4.5" />
      </IconBadge>
      <span className="hidden font-heading text-base sm:inline font-medium tracking-[0.04em] text-foreground">
        {translate('app.name')}
      </span>
    </div>
  );
};
export default PlatformLogo;
