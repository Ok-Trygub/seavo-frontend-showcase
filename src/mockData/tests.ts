import type { LocalizedText } from '@/mockData/types/course';
import type { CourseTestsSummary } from '@/mockData/types/tests';
import { courseDetail, localized } from '@/mockData/courseDetail';
export const courseTestSummaries: CourseTestsSummary[] = [
  {
    courseId: courseDetail.id,
    title: courseDetail.title,
    averageScore: courseDetail.averageTestScore,
    blocksPassed: courseDetail.blocks.filter((block) => block.status === 'completed').length,
    blocksTotal: courseDetail.blocksTotal,
    finalTestThreshold: courseDetail.finalTestThreshold,
    isFinalTestUnlocked: false,
  },
];
export const blockTestTitles = {
  port: localized('Читаємо портову картку', 'Reading the port card'),
  motion: localized('Що змінилося на хвилі?', 'What changed on the wave?'),
  communication: localized('Передай повідомлення', 'Relay the message'),
};
export const finalExamTitle = localized('Від причалу до відкритого моря', 'From berth to open sea');
export const resultsNotice = localized(
  'Показано приклади результатів. Проходження тестів у демоверсії недоступне.',
  'These are sample results. Tests cannot be taken in this demo.',
);
export const lessonTestTitles: Record<string, LocalizedText> = {
  'ship-measurements': localized('Де провести ватерлінію?', 'Where should the waterline go?'),
  alongside: localized('Розставте фото за часом', 'Put the photos in order'),
  'a-hull-in-motion': localized('Гребінь під серединою корпусу', 'A crest amidships'),
  'a-changing-balance': localized('Куди пересунеться G?', 'Which way will G move?'),
  'reading-a-moving-graph': localized('Два кути, одне значення', 'Two angles, one value'),
  'one-minute-report': localized('Факт чи припущення?', 'Observation or assumption?'),
  'radio-alphabet': localized('Розпізнайте позивний', 'Identify the call sign'),
  'on-board-message': localized('Складіть коротке повідомлення', 'Compose a short message'),
  logbook: localized('Виберіть запис для журналу', 'Choose a log entry'),
};
export const demoBlockResults: Record<
  string,
  {
    title: LocalizedText;
    average: number | null;
    passed: boolean;
    available: boolean;
  }
> = {
  port: { title: blockTestTitles.port, average: 90, passed: true, available: true },
  motion: { title: blockTestTitles.motion, average: 90, passed: false, available: false },
  communication: {
    title: blockTestTitles.communication,
    average: null,
    passed: false,
    available: false,
  },
};
export const demoExam = {
  completedBlockCount: courseDetail.blocks.filter((block) => block.status === 'completed').length,
  allBlocksComplete: false,
  meetsScoreThreshold: true,
  isEligibleForExam: false,
};
