import Image from 'next/image';

import CabinetPageLayout from '@/features/cabinetNavigation/CabinetPageLayout/CabinetPageLayout';
import ContinueCourseCard from '@/features/studentDashboard/ContinueCourseCard/ContinueCourseCard';
import ExamEligibilityCard from '@/features/studentDashboard/ExamEligibilityCard/ExamEligibilityCard';
import LearningProgressCard from '@/features/studentDashboard/LearningProgressCard/LearningProgressCard';
import LessonsToReview from '@/features/studentDashboard/LessonsToReview/LessonsToReview';
import StudyPlanCard from '@/features/studentDashboard/StudyPlanCard/StudyPlanCard';
import type { Locale } from '@/locales/config';
import { translate } from '@/locales/translate';
import { courseDetail } from '@/mockData/courseDetail';
import { student } from '@/mockData/dashboard';
import { bannerImage } from '@/mockData/platform';
interface HomePageProps {
  params: Promise<{
    locale: Locale;
  }>;
}
async function HomePage({ params }: HomePageProps) {
  const { locale } = await params;
  return (
    <CabinetPageLayout
      title={translate(locale, 'topbar.greeting', { name: student.greetingName[locale] })}
    >
      <div className="course-banner relative isolate flex min-h-52 items-start sm:min-h-40 sm:items-center overflow-hidden rounded-2xl border border-(--tile-glass-border) bg-[#0b2039] px-5 shadow-(--tile-glass-shadow) sm:px-8">
        {bannerImage ? (
          <Image
            src={bannerImage}
            alt=""
            loading="eager"
            sizes="(max-width: 640px) 100vw, (max-width: 1280px) 60vw, 720px"
            className="absolute inset-y-0 right-0 -z-20 h-full w-full object-cover object-[center_45%] sm:w-3/5 sm:object-[center_49%]"
          />
        ) : (
          <div className="course-banner-sea absolute inset-0 -z-20 bg-linear-to-br from-[#0b2039] to-[#11637b]" />
        )}
        <div className="course-banner-overlay absolute inset-0 -z-10 bg-linear-to-b from-[#0b2039] via-[#0b2039]/60 via-30% to-transparent to-55% sm:bg-linear-to-r sm:from-40% sm:via-[#0b2039]/20 sm:via-55% sm:to-70%" />
        <div className="course-banner-copy py-3 text-white sm:py-5">
          <p className="course-banner-label text-[11px] font-semibold tracking-[0.16em] text-[#a2efff] uppercase">
            {translate(locale, 'home.bannerLabel')}
          </p>
          <p className="mt-2 max-w-[13em] font-heading text-xl leading-tight font-semibold text-balance sm:text-2xl lg:text-3xl">
            {translate(locale, 'home.bannerTitle')}
          </p>
        </div>
      </div>
      <ContinueCourseCard
        course={{ id: courseDetail.id, title: courseDetail.title, progress: courseDetail.progress }}
      />
      <div className="dashboard-cards grid min-w-0 grid-cols-1 items-stretch gap-x-5 gap-y-7 lg:grid-cols-2">
        <LessonsToReview course={courseDetail} locale={locale} />
        <ExamEligibilityCard
          course={{
            averageTestScore: courseDetail.averageTestScore,
            passingScore: courseDetail.passingScore,
            isFinalExamAvailable: courseDetail.isFinalExamAvailable,
          }}
          locale={locale}
        />
        <LearningProgressCard course={courseDetail} locale={locale} />
        <StudyPlanCard />
      </div>
    </CabinetPageLayout>
  );
}
export default HomePage;
