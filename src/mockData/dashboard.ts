import { courseDetail, localized } from '@/mockData/courseDetail';
import { guestAccount } from '@/mockData/platform';
import type { Course, StudentProfile } from '@/mockData/types/course';
export const student: StudentProfile = {
  greetingName: localized('Маріє', 'Maria'),
  shortName: localized('Марія К.', 'Maria K.'),
  initials: 'MK',
  role: localized('Курсантка', 'Cadet'),
  email: guestAccount.email,
};
export const myCourses: Course[] = [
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
