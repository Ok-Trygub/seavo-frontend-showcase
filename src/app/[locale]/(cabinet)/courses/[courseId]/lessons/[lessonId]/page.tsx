import { notFound } from 'next/navigation';

import CabinetPageLayout from '@/features/cabinetNavigation/CabinetPageLayout/CabinetPageLayout';
import LessonArticle from '@/features/lessons/LessonArticle/LessonArticle';
import LessonInDevelopment from '@/features/lessons/LessonInDevelopment/LessonInDevelopment';
import LessonLayout from '@/features/lessons/LessonLayout/LessonLayout';
import type { Locale } from '@/locales/config';
import {
  courseDetail,
  findLessonWithBlock,
  formatBlockTitleWithNumber,
  isCourseAvailable,
} from '@/mockData/courseDetail';
import { getLessonContent } from '@/mockData/lessons/index';
import { platformFeatures } from '@/mockData/platformFeatures';
interface LessonPageProps {
  params: Promise<{
    locale: Locale;
    courseId: string;
    lessonId: string;
  }>;
}
async function LessonPage({ params }: LessonPageProps) {
  const { locale, courseId, lessonId } = await params;
  const lessonWithBlock = findLessonWithBlock(lessonId);
  if (!isCourseAvailable(courseId) || !lessonWithBlock) {
    notFound();
  }
  const lessonContent = getLessonContent(locale, lessonId);
  return (
    <CabinetPageLayout title={courseDetail.title[locale]}>
      <LessonLayout courseId={courseId} blockId={lessonWithBlock.block.id}>
        {lessonContent ? (
          <LessonArticle
            lessonContent={lessonContent}
            testHref={
              platformFeatures.testsPath &&
              `/${locale}/${platformFeatures.testsPath}?block=${lessonWithBlock.block.id}&lesson=${lessonWithBlock.lesson.id}#test-${lessonWithBlock.lesson.id}`
            }
          />
        ) : (
          <LessonInDevelopment
            blockTitle={formatBlockTitleWithNumber(lessonWithBlock.block)}
            lessonTitle={lessonWithBlock.lesson.title}
          />
        )}
      </LessonLayout>
    </CabinetPageLayout>
  );
}
export default LessonPage;
