'use client';
import { FC } from 'react';
import { LuAnchor } from 'react-icons/lu';
import { useLocale } from '@/providers/locale-provider';
type PlatformLogoProps = {
  showFullLogo: boolean;
};
const PlatformLogo: FC<PlatformLogoProps> = ({ showFullLogo }) => {
  const { translate } = useLocale();
  return (
    <div className={`flex items-center gap-3 ${showFullLogo ? '' : 'justify-center'}`}>
      <span
        className="brand-gradient-diagonal inline-flex size-8 shrink-0 items-center justify-center rounded-lg text-on-gradient"
        aria-hidden="true"
      >
        <LuAnchor className="size-4.5" />
      </span>
      {showFullLogo && (
        <span className="font-heading text-base font-medium tracking-[0.04em] text-foreground">
          {translate('app.name')}
        </span>
      )}
    </div>
  );
};
export default PlatformLogo;
