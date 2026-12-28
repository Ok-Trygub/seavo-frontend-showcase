import type { CourseBlock, CourseDetail, Lesson } from '@/mockData/types/course';
import { lessonsToReview } from '@/mockData/dashboard';
import { demoExam, demoBlockResults, lessonTestTitles, resultsNotice } from '@/mockData/tests';
export function getExamProgress(course: CourseDetail, _scope: 'opened' | 'all') {
  return { ...demoExam, requiredBlocks: course.blocksTotal };
}
export function getReviewSuggestions(_course: CourseDetail) {
  return { lessonsToReview, threshold: 0, hasResults: true };
}
export function isPassingScore(score: number | undefined, threshold: number) {
  return score !== undefined && score >= threshold;
}
export function canTakeBlockTest(block: CourseBlock, _threshold: number) {
  return demoBlockResults[block.id]?.available ?? false;
}
export function getBlockTestDetails(block: CourseBlock, threshold: number) {
  const result = demoBlockResults[block.id];
  return {
    title: result?.title ?? block.title,
    completedTestCount: block.lessonsDone,
    averageScore: result?.average ?? null,
    hasPassedBlockTest: result?.passed ?? false,
    isBlockTestUnlocked: canTakeBlockTest(block, threshold),
  };
}
export function getExamSummary(_course: { blocksTotal: number }) {
  return {
    hasPassedAllBlocks: demoExam.allBlocksComplete,
    meetsExamScoreThreshold: demoExam.meetsScoreThreshold,
  };
}
export function getTestBlocks(course: CourseDetail) {
  return course.blocks;
}
export function getLessonTestTitle(lesson: Lesson) {
  return lessonTestTitles[lesson.id] ?? lesson.title;
}
export const testNotice = resultsNotice;
export const showShopAction = false;
