import type { CourseBlock } from '@/mockData/types/course';
export function isPassingScore(score: number | undefined, threshold: number) {
  return score !== undefined && score >= threshold;
}
export function canTakeBlockTest(_block: CourseBlock, _threshold: number) {
  return false;
}
