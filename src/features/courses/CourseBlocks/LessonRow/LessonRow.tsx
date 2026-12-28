'use client';
import { FC } from 'react';
import Link from 'next/link';
import { useLocale } from '@/providers/locale-provider';
import type { Lesson } from '@/mockData/types/course';
import LessonStatusAndTitle from '@/features/courses/CourseBlocks/LessonRow/LessonStatusAndTitle/LessonStatusAndTitle';
type LessonRowProps = {
  courseId: string;
  lesson: Lesson;
  scoreThreshold: number;
};
const LessonRow: FC<LessonRowProps> = ({ courseId, lesson, scoreThreshold }) => {
  const { locale } = useLocale();
  const isLessonLocked = lesson.status === 'locked';
  return (
    <li className={`text-[14px] ${isLessonLocked ? 'opacity-55' : ''}`}>
      {isLessonLocked ? (
        <div className="flex items-center gap-3 px-1.5 py-2">
          <LessonStatusAndTitle lesson={lesson} scoreThreshold={scoreThreshold} />
        </div>
      ) : (
        <Link
          href={`/${locale}/courses/${courseId}/lessons/${lesson.id}`}
          className="flex cursor-pointer items-center gap-3 rounded-lg px-1.5 py-2 transition-colors hover:bg-(--course-block-hover) active:bg-(--course-block-hover)"
        >
          <LessonStatusAndTitle lesson={lesson} scoreThreshold={scoreThreshold} />
        </Link>
      )}
    </li>
  );
};
export default LessonRow;
