import type { Locale } from '@/locales/config';
export type LocalizedText = Record<Locale, string>;
export type CourseIcon = 'ship' | 'engine' | 'lifebuoy';
export type GradientVariant = 'brand' | 'teal';
export interface Course {
  id: string;
  title: LocalizedText;
  startDate: string;
  status: LocalizedText;
  progress: number;
  icon: CourseIcon;
  gradient: GradientVariant;
  archived?: boolean;
}
export interface StudentProfile {
  greetingName: LocalizedText;
  shortName: LocalizedText;
  initials: string;
  role: LocalizedText;
  email: string;
}
export type LessonStatus = 'completed' | 'open' | 'preview' | 'locked';
export interface Lesson {
  id: string;
  number: number;
  title: LocalizedText;
  status: LessonStatus;
  testScore?: number;
}
export type CourseBlockStatus = 'completed' | 'current' | 'open' | 'locked';
export type CourseBlockIcon =
  'ship' | 'crane' | 'hold' | 'water' | 'tools' | 'lifebuoy' | 'compass' | 'clipboard' | 'book';
export interface CourseBlock {
  icon?: CourseBlockIcon;
  id: string;
  title: LocalizedText;
  status: CourseBlockStatus;
  lessonsTotal: number;
  lessonsDone: number;
  testScore?: number;
  lessons: Lesson[];
  blockNumber: number;
}
export interface CourseWithExamAccess {
  id: string;
  title: LocalizedText;
  startDate: string;
  progress: number;
  blocksTotal: number;
  averageTestScore: number;
  blocks: CourseBlock[];
  passingScore: number;
  isFinalExamAvailable: boolean;
  finalTestScore?: number;
}
