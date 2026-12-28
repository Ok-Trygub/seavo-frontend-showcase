import { notFound } from 'next/navigation';
import type { Locale } from '@/locales/config';
import { courseDetail, findLessonWithBlock, isCourseAvailable } from '@/mockData/courseDetail';
import { getLessonContent } from '@/mockData/lessons/index';
import CabinetPageLayout from '@/features/cabinetNavigation/CabinetPageLayout/CabinetPageLayout';
import LessonLayout from '@/features/lessons/LessonLayout/LessonLayout';
import LessonArticle from '@/features/lessons/LessonArticle/LessonArticle';
import LessonInDevelopment from '@/features/lessons/LessonInDevelopment/LessonInDevelopment';
interface LessonPageProps {
  params: Promise<{
    locale: Locale;
    courseId: string;
    lessonId: string;
  }>;
}
export default async function LessonPage({ params }: LessonPageProps) {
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
            testHref={`/${locale}/tests?block=${lessonWithBlock.block.id}&lesson=${lessonWithBlock.lesson.id}#test-${lessonWithBlock.lesson.id}`}
          />
        ) : (
          <LessonInDevelopment
            blockTitle={lessonWithBlock.block.title}
            lessonTitle={lessonWithBlock.lesson.title}
          />
        )}
      </LessonLayout>
    </CabinetPageLayout>
  );
}
