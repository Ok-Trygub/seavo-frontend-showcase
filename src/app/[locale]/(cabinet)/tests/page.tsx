import { getTestBlocks } from '@/mockData/courseRules';
import type { Locale } from '@/locales/config';
import { courseDetail } from '@/mockData/courseDetail';
import { courseTestSummaries } from '@/mockData/tests';
import CabinetPageLayout from '@/features/cabinetNavigation/CabinetPageLayout/CabinetPageLayout';
import CourseTestList from '@/features/tests/CourseTestList/CourseTestList';
import FinalExamCard from '@/features/tests/FinalExamCard/FinalExamCard';
interface TestsPageProps {
  searchParams: Promise<{
    block?: string;
  }>;
  params: Promise<{
    locale: Locale;
  }>;
}
export default async function TestsPage({ params, searchParams }: TestsPageProps) {
  const { block } = await searchParams;
  const { locale } = await params;
  const courseTestSummary = courseTestSummaries.find(
    (course) => course.courseId === courseDetail.id,
  );
  return (
    <CabinetPageLayout title={courseDetail.title[locale]}>
      <div className="flex w-full flex-col gap-6">
        {courseTestSummary && <FinalExamCard course={courseTestSummary} />}
        <CourseTestList
          key={block}
          initialBlockId={block}
          blocks={getTestBlocks(courseDetail)}
          scoreThreshold={courseDetail.finalTestThreshold}
        />
      </div>
    </CabinetPageLayout>
  );
}
