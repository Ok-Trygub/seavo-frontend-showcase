'use client';
import { FC } from 'react';
import { useLocale } from '@/providers/locale-provider';
const LessonsTableHeader: FC = () => {
  const { translate } = useLocale();
  return (
    <div className="flex items-center gap-2 text-[12px] font-medium text-muted-foreground">
      <span className="w-5 shrink-0" aria-hidden="true" />
      <span className="min-w-0 flex-1" aria-hidden="true" />
      <span className="w-24 shrink-0 text-center">{translate('lesson.testResultColumn')}</span>
      <span className="ml-5 flex w-20 shrink-0 items-center justify-center">
        {translate('lesson.statusColumn')}
      </span>
    </div>
  );
};
export default LessonsTableHeader;
