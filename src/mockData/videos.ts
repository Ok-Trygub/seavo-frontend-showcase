import type { LessonVideo } from '@/mockData/types/video';
import { localized } from '@/mockData/courseDetail';
export const lessonVideos: LessonVideo[] = [];
export const emptyVideoLibrary = localized(
  'Відео поки немає. Відкрийте уроки, щоб дослідити інтерактивні схеми.',
  'No videos yet. Explore the interactive diagrams in the lessons.',
);
