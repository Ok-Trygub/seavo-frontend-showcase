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
export interface ContinueLesson {
  courseTitle: LocalizedText;
  moduleCurrent: number;
  moduleTotal: number;
  lessonTitle: LocalizedText;
  progress: number;
}
export interface StudyEvent {
  id: string;
  date: LocalizedText;
  kind: LocalizedText;
  title: LocalizedText;
  time: string;
}
export interface StudentProfile {
  greetingName: LocalizedText;
  shortName: LocalizedText;
  initials: string;
  role: LocalizedText;
  email: string;
}
export type LessonStatus = 'completed' | 'current' | 'open' | 'preview' | 'locked';
export interface Lesson {
  id: string;
  number: number;
  title: LocalizedText;
  status: LessonStatus;
  testScore?: number;
}
export type CourseBlockStatus = 'completed' | 'current' | 'locked';
export interface CourseBlock {
  id: string;
  title: LocalizedText;
  status: CourseBlockStatus;
  lessonsTotal: number;
  lessonsOpened: number;
  lessonsDone: number;
  currentLessonId?: string;
  testScore?: number;
  lessons: Lesson[];
  blockNumber: number;
}
export interface CourseDetail {
  id: string;
  title: LocalizedText;
  startDate: string;
  progress: number;
  blocksOpened: number;
  blocksTotal: number;
  averageTestScore: number;
  finalTestThreshold: number;
  blocks: CourseBlock[];
}
