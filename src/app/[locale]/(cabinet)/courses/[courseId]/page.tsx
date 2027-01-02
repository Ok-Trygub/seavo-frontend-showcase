import { notFound } from 'next/navigation';

import CabinetPageLayout from '@/features/cabinetNavigation/CabinetPageLayout/CabinetPageLayout';
import CourseBlocks from '@/features/courses/CourseBlocks/CourseBlocks';
import CourseHeader from '@/features/courses/CourseHeader/CourseHeader';
import type { Locale } from '@/locales/config';
import { translate } from '@/locales/translate';
import { courseDetail, defaultSelectedBlockId, isCourseAvailable } from '@/mockData/courseDetail';
interface CoursePageProps {
  params: Promise<{
    locale: Locale;
    courseId: string;
  }>;
  searchParams: Promise<{
    block?: string;
  }>;
}
async function CoursePage({ params, searchParams }: CoursePageProps) {
  const { locale, courseId } = await params;
  if (!isCourseAvailable(courseId)) notFound();
  const { block: requestedBlockId } = await searchParams;
  return (
    <CabinetPageLayout title={translate(locale, 'sidebar.myCourses')}>
      <CourseHeader
        course={{
          progress: courseDetail.progress,
          title: courseDetail.title,
          startDate: courseDetail.startDate,
          averageTestScore: courseDetail.averageTestScore,
          passingScore: courseDetail.passingScore,
          isFinalExamAvailable: courseDetail.isFinalExamAvailable,
        }}
      />
      <CourseBlocks
        courseId={courseDetail.id}
        blocks={courseDetail.blocks}
        scoreThreshold={courseDetail.passingScore}
        requestedBlockId={requestedBlockId ?? defaultSelectedBlockId}
      />
    </CabinetPageLayout>
  );
}
export default CoursePage;
