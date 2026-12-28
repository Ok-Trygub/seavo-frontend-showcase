import type { LocalizedText } from '@/mockData/types/course';
export interface CourseTestsSummary {
  courseId: string;
  title: LocalizedText;
  averageScore: number;
  blocksPassed: number;
  blocksTotal: number;
  finalTestThreshold: number;
  finalTestScore?: number;
  isFinalTestUnlocked: boolean;
}
