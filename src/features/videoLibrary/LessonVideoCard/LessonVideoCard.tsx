'use client';
import { FC } from 'react';
import Link from 'next/link';
import { LuPlay } from 'react-icons/lu';
import { useLocale } from '@/providers/locale-provider';
import type { LocalizedText } from '@/mockData/types/course';
interface LessonVideoCardProps {
  courseId: string;
  lessonId: string;
  lessonTitle: LocalizedText;
  blockTitle: LocalizedText;
  duration: string;
}
const LessonVideoCard: FC<LessonVideoCardProps> = ({
  courseId,
  lessonId,
  lessonTitle,
  blockTitle,
  duration,
}) => {
  const { locale, localize } = useLocale();
  return (
    <Link
      href={`/${locale}/courses/${courseId}/lessons/${lessonId}`}
      className="group flex h-full cursor-pointer flex-col rounded-2xl border border-(--tile-glass-border) bg-(--tile-glass-background) bg-(image:--tile-glass-surface) p-4 shadow-(--tile-glass-shadow)"
    >
      <span className="relative flex aspect-video items-center justify-center rounded-xl border border-accent-border bg-accent-soft transition-colors group-hover:bg-hover">
        <LuPlay className="size-8 text-accent" aria-hidden="true" />
        <span className="absolute right-2 bottom-2 rounded-md bg-background px-1.5 py-0.5 text-[11px] font-medium text-foreground tabular-nums">
          {duration}
        </span>
      </span>
      <span className="mt-3 text-sm font-semibold text-foreground">{localize(lessonTitle)}</span>
      <span className="mt-1 text-[12px] text-muted-foreground">{localize(blockTitle)}</span>
    </Link>
  );
};
export default LessonVideoCard;
