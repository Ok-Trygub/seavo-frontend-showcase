'use client';
import Link from 'next/link';
import { type FC, useState } from 'react';
import { LuBookOpen, LuCirclePlay, LuVideo } from 'react-icons/lu';

import ArchiveStar from '@/components/ArchiveStar/ArchiveStar';
import SectionSwitcher from '@/components/SectionSwitcher/SectionSwitcher';
import LessonNumberBadge from '@/features/learning/LessonNumberBadge/LessonNumberBadge';
import { useArchivedMaterials } from '@/hooks/useMaterialArchive/useMaterialArchive';
import { courseDetail } from '@/mockData/courseDetail';
import { videoDurations } from '@/mockData/learningSession';
import { platformFeatures } from '@/mockData/platformFeatures';
import { useLocale } from '@/providers/locale-provider';
const archiveTabs = [
  { type: 'lesson', label: 'archive.lessons', icon: LuBookOpen },
  { type: 'video', label: 'sidebar.videos', icon: LuVideo },
] as const;
const lessons = courseDetail.blocks
  .flatMap((block) => block.lessons)
  .filter((lesson) => lesson.status !== 'locked');
const videoLessons = lessons.filter((lesson) => videoDurations.has(lesson.id));
const ArchivedMaterials: FC = () => {
  const [selectedTab, setSelectedTab] = useState<(typeof archiveTabs)[number]>(archiveTabs[0]);
  const { locale, translate, localize } = useLocale();
  const materialType = selectedTab.type;
  const isVideoTabSelected = materialType === 'video';
  const savedMaterials = useArchivedMaterials(
    materialType,
    courseDetail.id,
    isVideoTabSelected ? videoLessons : lessons,
  );
  return (
    <div className="flex min-w-0 flex-col items-start gap-[26px]">
      {platformFeatures.videosPath && (
        <SectionSwitcher
          label="sidebar.archive"
          options={archiveTabs}
          selected={selectedTab}
          onSelect={setSelectedTab}
        />
      )}
      <ul
        aria-live="polite"
        className="glass-panel-soft w-full divide-y divide-card-border/60 rounded-2xl px-2.5 py-1 sm:px-4"
      >
        {savedMaterials.length === 0 && (
          <li className="px-2 py-6 text-sm text-muted-foreground">{translate('archive.empty')}</li>
        )}
        {savedMaterials.map((lesson) => (
          <li
            key={materialType + lesson.id}
            className="lesson-row-link group/lesson flex items-center lesson-list-highlight"
          >
            <Link
              href={`/${locale}/courses/${courseDetail.id}/lessons/${lesson.id}`}
              className="lesson-list-row min-w-0 flex-1 rounded-xl pr-2"
            >
              <LessonNumberBadge number={lesson.number} isCompact>
                {isVideoTabSelected ? <LuCirclePlay className="size-4" aria-hidden /> : null}
              </LessonNumberBadge>
              <span className="min-w-0 flex-1 content-list-title">{localize(lesson.title)}</span>
              {isVideoTabSelected && (
                <span className="text-xs text-muted-foreground tabular-nums">
                  {videoDurations.get(lesson.id)}
                </span>
              )}
            </Link>
            <ArchiveStar
              type={materialType}
              courseId={courseDetail.id}
              lessonId={lesson.id}
              title={localize(lesson.title)}
            />
          </li>
        ))}
      </ul>
    </div>
  );
};
export default ArchivedMaterials;
