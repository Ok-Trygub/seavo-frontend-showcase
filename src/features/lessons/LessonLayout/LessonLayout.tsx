'use client';
import { type FC, type ReactNode } from 'react';
import { FaChevronLeft } from 'react-icons/fa';

import ButtonLink from '@/components/ButtonLink/ButtonLink';
import { useLocale } from '@/providers/locale-provider';
interface LessonLayoutProps {
  courseId: string;
  blockId: string;
  children: ReactNode;
}
const LessonLayout: FC<LessonLayoutProps> = ({ courseId, blockId, children }) => {
  const { locale, translate } = useLocale();
  return (
    <div className="mx-auto flex w-full max-w-240 flex-col gap-6">
      <ButtonLink
        href={`/${locale}/courses/${courseId}?block=${blockId}`}
        variant="glass"
        className="w-fit"
      >
        <FaChevronLeft className="size-3" aria-hidden="true" />
        {translate('lesson.backToCourse')}
      </ButtonLink>

      {children}
    </div>
  );
};
export default LessonLayout;
