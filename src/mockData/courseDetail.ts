import type { CourseBlock, CourseDetail, Lesson, LocalizedText } from '@/mockData/types/course';
export const localized = (uk: string, en: string): LocalizedText => ({ uk, en });
export const currentLesson: Lesson = {
  id: 'a-changing-balance',
  number: 4,
  status: 'current',
  title: localized('Де точка рівноваги?', 'Where is the balance point?'),
};
const portLessons: Lesson[] = [
  {
    id: 'ship-measurements',
    number: 1,
    title: localized('Як прочитати картку судна', 'Reading a vessel profile'),
    status: 'completed',
    testScore: 80,
  },
  {
    id: 'alongside',
    number: 2,
    title: localized('Один день біля причалу', 'A day alongside'),
    status: 'completed',
    testScore: 100,
  },
];
const motionLessons: Lesson[] = [
  {
    id: 'a-hull-in-motion',
    number: 3,
    title: localized('Як хвиля змінює форму корпусу', 'How a wave bends the hull'),
    status: 'completed',
    testScore: 90,
  },
  currentLesson,
  {
    id: 'reading-a-moving-graph',
    number: 5,
    title: localized('Від руху до графіка', 'From motion to a graph'),
    status: 'open',
  },
  {
    id: 'one-minute-report',
    number: 6,
    title: localized('Як описати спостереження за хвилину', 'A one-minute observation report'),
    status: 'open',
  },
];
const communicationLessons: Lesson[] = [
  {
    id: 'radio-alphabet',
    number: 7,
    title: localized('Алфавіт в ефірі', 'The radio alphabet'),
    status: 'locked',
  },
  {
    id: 'on-board-message',
    number: 8,
    title: localized('Коротке повідомлення з борту', 'A short message from the ship'),
    status: 'locked',
  },
  {
    id: 'logbook',
    number: 9,
    title: localized('Що записати в журнал', 'What goes in the logbook?'),
    status: 'locked',
  },
];
function describeBlock(
  block: Omit<CourseBlock, 'lessonsTotal' | 'lessonsOpened' | 'lessonsDone'>,
): CourseBlock {
  return {
    ...block,
    lessonsTotal: block.lessons.length,
    lessonsOpened: block.lessons.filter((lesson) => lesson.status !== 'locked').length,
    lessonsDone: block.lessons.filter((lesson) => lesson.status === 'completed').length,
  };
}
const blocks = [
  describeBlock({
    id: 'port',
    blockNumber: 1,
    title: localized('Мова порту', 'The language of ports'),
    status: 'completed',
    lessons: portLessons,
    testScore: 90,
  }),
  describeBlock({
    id: 'motion',
    blockNumber: 2,
    title: localized('Судно в русі', 'A ship in motion'),
    status: 'current',
    lessons: motionLessons,
    currentLessonId: currentLesson.id,
  }),
  describeBlock({
    id: 'communication',
    blockNumber: 3,
    title: localized('Зв’язок у морі', 'Communication at sea'),
    status: 'locked',
    lessons: communicationLessons,
  }),
];
export const lessons = blocks.flatMap((block) => block.lessons);
const scores = lessons.flatMap((lesson) =>
  lesson.testScore === undefined ? [] : [lesson.testScore],
);
export const courseDetail: CourseDetail = {
  id: 'maritime-fundamentals',
  title: localized('Maritime Fundamentals', 'Maritime Fundamentals'),
  startDate: '01.06.2026',
  progress: Math.round(
    (100 * lessons.filter((lesson) => lesson.status === 'completed').length) / lessons.length,
  ),
  blocksOpened: blocks.filter((block) => block.status !== 'locked').length,
  blocksTotal: blocks.length,
  averageTestScore: Math.round(scores.reduce((sum, score) => sum + score, 0) / scores.length),
  finalTestThreshold: 80,
  blocks,
};
export function findLessonWithBlock(lessonId: string) {
  for (const block of blocks) {
    const lesson = block.lessons.find((entry) => entry.id === lessonId);
    if (lesson && lesson.status !== 'locked') return { block, lesson };
  }
  return null;
}
export const defaultExpandedBlockId = blocks.find((block) => block.status === 'current')?.id;
export function isCourseAvailable(courseId: string) {
  return courseId === courseDetail.id;
}
