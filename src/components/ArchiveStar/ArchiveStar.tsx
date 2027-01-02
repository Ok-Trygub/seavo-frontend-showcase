'use client';
import type { FC } from 'react';
import { LuStar } from 'react-icons/lu';

import Tooltip from '@/components/Tooltip/Tooltip';
import {
  type MaterialType,
  useMaterialArchive,
} from '@/hooks/useMaterialArchive/useMaterialArchive';
import { useLocale } from '@/providers/locale-provider';
interface ArchiveStarProps {
  type: MaterialType;
  courseId: string;
  lessonId: string;
  title: string;
}
const ArchiveStar: FC<ArchiveStarProps> = ({ type, courseId, lessonId, title }) => {
  const { translate } = useLocale();
  const { isArchived, toggleArchive } = useMaterialArchive(type, courseId, lessonId);
  const archiveLabel = translate(isArchived ? 'lesson.removeFromArchive' : 'lesson.addToArchive');
  return (
    <Tooltip
      placement="aboveIcon"
      width="content"
      text={archiveLabel}
      className="shrink-0 -translate-x-[5px]"
    >
      <button
        type="button"
        aria-label={`${archiveLabel}: ${title}`}
        aria-pressed={isArchived}
        onClick={toggleArchive}
        className={`archive-star grid size-10 shrink-0 cursor-pointer place-items-center rounded-xl transition-colors hover:text-warning focus-visible:outline-offset-[-2px] ${isArchived ? 'text-warning' : 'text-muted-foreground'}`}
      >
        <LuStar className="size-4" fill={isArchived ? 'currentColor' : 'none'} aria-hidden />
      </button>
    </Tooltip>
  );
};
export default ArchiveStar;
