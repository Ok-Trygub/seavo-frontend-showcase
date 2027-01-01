import type {
  CourseBlock,
  CourseWithExamAccess,
  Lesson,
  LocalizedText,
} from '@/mockData/types/course';
export const localized = (uk: string, en: string): LocalizedText => ({ uk, en });
export const currentLesson: Lesson = {
  id: 'a-changing-balance',
  number: 4,
  status: 'open',
  title: localized('Де точка рівноваги?', 'Where is the balance point?'),
};
const portLessons: Lesson[] = [
  {
    id: 'ship-measurements',
    number: 1,
    title: localized('Як прочитати картку судна', 'Reading a vessel profile'),
    status: 'completed',
    testScore: 70,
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
];
const observationLessons: Lesson[] = [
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
function describeBlock(block: Omit<CourseBlock, 'lessonsTotal' | 'lessonsDone'>): CourseBlock {
  return {
    ...block,
    lessonsTotal: block.lessons.length,
    lessonsDone: block.lessons.filter((lesson) => lesson.status === 'completed').length,
  };
}
const blocks = [
  describeBlock({
    id: 'port',
    blockNumber: 1,
    title: localized('Мова порту', 'The language of ports'),
    status: 'completed',
    icon: 'crane',
    lessons: portLessons,
    testScore: 85,
  }),
  describeBlock({
    id: 'motion',
    blockNumber: 2,
    title: localized('Судно в русі', 'A ship in motion'),
    status: 'current',
    icon: 'ship',
    lessons: motionLessons,
  }),
  describeBlock({
    id: 'observations',
    blockNumber: 3,
    title: localized('Від графіка до звіту', 'From graph to report'),
    status: 'open',
    icon: 'clipboard',
    lessons: observationLessons,
  }),
];
export const lessons = blocks.flatMap((block) => block.lessons);
const scores = lessons.flatMap((lesson) =>
  lesson.testScore === undefined ? [] : [lesson.testScore],
);
export const courseDetail: CourseWithExamAccess = {
  id: 'maritime-fundamentals',
  title: localized('Maritime Fundamentals', 'Maritime Fundamentals'),
  startDate: '31.12.2026',
  progress: Math.round(
    (100 * lessons.filter((lesson) => lesson.status === 'completed').length) / lessons.length,
  ),
  blocksTotal: blocks.length,
  averageTestScore: Math.round(scores.reduce((sum, score) => sum + score, 0) / scores.length),
  passingScore: 80,
  isFinalExamAvailable: false,
  blocks,
};
export function findLessonWithBlock(lessonId: string) {
  for (const block of blocks) {
    const lesson = block.lessons.find((entry) => entry.id === lessonId);
    if (lesson && lesson.status !== 'locked') return { block, lesson };
  }
  return null;
}
export const defaultSelectedBlockId = blocks.find((block) => block.status === 'current')?.id;
export function isCourseAvailable(courseId: string) {
  return courseId === courseDetail.id;
}
export function formatBlockTitleWithNumber({ blockNumber, title }: CourseBlock) {
  return localized(`Блок ${blockNumber} · ${title.uk}`, `Block ${blockNumber} · ${title.en}`);
}
