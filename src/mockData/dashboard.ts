import { guestAccount } from '@/mockData/platform';
import type { ContinueLesson, Course, StudentProfile, StudyEvent } from '@/mockData/types/course';
import { courseDetail, currentLesson, lessons, localized } from '@/mockData/courseDetail';
export const student: StudentProfile = {
  greetingName: localized('Маріє', 'Maria'),
  shortName: localized('Марія К.', 'Maria K.'),
  initials: 'MK',
  role: localized('Курсантка', 'Cadet'),
  email: guestAccount.email,
};
export const continueLesson: ContinueLesson = {
  courseTitle: courseDetail.title,
  moduleCurrent: 2,
  moduleTotal: courseDetail.blocksTotal,
  lessonTitle: currentLesson.title,
  progress: courseDetail.progress,
};
export const continueLessonId = currentLesson.id;
export const courses: Course[] = [
  {
    id: courseDetail.id,
    title: courseDetail.title,
    startDate: courseDetail.startDate,
    status: localized('У процесі', 'In progress'),
    progress: courseDetail.progress,
    icon: 'ship',
    gradient: 'brand',
  },
];
export const myCourses = courses;
export const lessonsToReview = lessons.filter(
  (lesson) => lesson.id === 'ship-measurements' || lesson.id === 'a-hull-in-motion',
);
export const examChecklist = courseDetail.blocks.map((block) => ({
  id: block.id,
  title: block.title,
  complete: block.status === 'completed',
}));
export function createStudyEvents(today: Date): StudyEvent[] {
  function eventDate(daysAhead: number) {
    const date = new Date(today);
    date.setUTCDate(date.getUTCDate() + daysAhead);
    const options = { day: 'numeric', month: 'short', timeZone: 'UTC' } as const;
    return localized(
      date.toLocaleDateString('uk-UA', options),
      date.toLocaleDateString('en-GB', options),
    );
  }
  return [
    {
      id: 'balance',
      date: eventDate(1),
      kind: localized('Практика', 'Practice'),
      title: currentLesson.title,
      time: '10:00',
    },
    {
      id: 'report',
      date: eventDate(3),
      kind: localized('Вправа', 'Exercise'),
      title: localized('Хвилина спостережень', 'One minute of observations'),
      time: '16:30',
    },
  ];
}
