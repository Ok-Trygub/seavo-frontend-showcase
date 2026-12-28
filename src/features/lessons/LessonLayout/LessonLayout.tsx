'use client';
import { FC, ReactNode } from 'react';
import Link from 'next/link';
import {
  buttonBaseClasses,
  buttonSizeClasses,
} from '@/components/PrimaryButton/PrimaryButton.styles';
import { secondaryButtonVariantClasses } from '@/components/SecondaryButton/SecondaryButton.styles';
import { useLocale } from '@/providers/locale-provider';
import { FaChevronLeft } from 'react-icons/fa';
interface LessonLayoutProps {
  courseId: string;
  blockId: string;
  children: ReactNode;
}
const LessonLayout: FC<LessonLayoutProps> = ({ courseId, blockId, children }) => {
  const { locale, translate } = useLocale();
  return (
    <div className="mx-auto flex w-full max-w-240 flex-col gap-6">
      <Link
        href={`/${locale}/courses/${courseId}?block=${blockId}`}
        className={`${buttonBaseClasses} ${secondaryButtonVariantClasses.glass} ${buttonSizeClasses.sm} w-fit`}
      >
        <FaChevronLeft className="size-3" aria-hidden="true" />
        {translate('lesson.backToCourse')}
      </Link>

      <div className="rounded-3xl border border-(--lesson-backdrop-border) bg-(--lesson-backdrop) bg-(image:--lesson-backdrop-surface) shadow-(--lesson-backdrop-shadow) p-(--lesson-backdrop-padding)">
        {children}
      </div>
    </div>
  );
};
export default LessonLayout;
