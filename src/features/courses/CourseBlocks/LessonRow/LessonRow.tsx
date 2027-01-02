import Link from 'next/link';
import { type FC } from 'react';

import ArchiveStar from '@/components/ArchiveStar/ArchiveStar';
import LessonRowContent from '@/features/courses/CourseBlocks/LessonRow/LessonRowContent/LessonRowContent';
import type { Lesson } from '@/mockData/types/course';
import { useLocale } from '@/providers/locale-provider';
type LessonRowProps = {
  courseId: string;
  lesson: Lesson;
  scoreThreshold: number;
};
const LessonRow: FC<LessonRowProps> = ({ courseId, lesson, scoreThreshold }) => {
  const { locale, localize } = useLocale();
  const lessonContent = <LessonRowContent lesson={lesson} scoreThreshold={scoreThreshold} />;
  if (lesson.status === 'locked') {
    return (
      <li className="lesson-list-row min-w-0 flex-1 rounded-xl text-left text-muted-foreground">
        {lessonContent}
      </li>
    );
  }
  return (
    <li className="lesson-row-link group/lesson flex items-center">
      <Link
        href={`/${locale}/courses/${courseId}/lessons/${lesson.id}`}
        className="lesson-list-row min-w-0 flex-1 rounded-xl text-left relative isolate cursor-pointer before:pointer-events-none before:absolute before:inset-y-0 before:-right-10 before:left-0 before:-z-10 before:rounded-xl before:transition-colors before:duration-200 group-hover/lesson:before:bg-hover/60 sm:pr-1.5"
      >
        {lessonContent}
      </Link>
      <ArchiveStar
        type="lesson"
        courseId={courseId}
        lessonId={lesson.id}
        title={localize(lesson.title)}
      />
    </li>
  );
};
export default LessonRow;
