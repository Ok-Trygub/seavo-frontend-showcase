import type { Locale } from '@/locales/config';
import { translate } from '@/locales/translate';
import { courseDetail, findLessonWithBlock } from '@/mockData/courseDetail';
import { emptyVideoLibrary, lessonVideos } from '@/mockData/videos';
import CabinetPageLayout from '@/features/cabinetNavigation/CabinetPageLayout/CabinetPageLayout';
import LessonVideoCard from '@/features/videoLibrary/LessonVideoCard/LessonVideoCard';
interface VideosPageProps {
  params: Promise<{
    locale: Locale;
  }>;
}
export default async function VideosPage({ params }: VideosPageProps) {
  const { locale } = await params;
  return (
    <CabinetPageLayout title={translate(locale, 'sidebar.videos')}>
      {lessonVideos.length === 0 && (
        <p className="rounded-2xl border border-(--tile-glass-border) bg-(--tile-glass-background) bg-(image:--tile-glass-surface) p-5 text-sm text-muted-foreground shadow-(--tile-glass-shadow)">
          {emptyVideoLibrary[locale]}
        </p>
      )}
      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {lessonVideos.map(({ lessonId, duration }) => {
          const lessonWithBlock = findLessonWithBlock(lessonId);
          return (
            lessonWithBlock && (
              <li key={lessonId}>
                <LessonVideoCard
                  courseId={courseDetail.id}
                  lessonId={lessonId}
                  lessonTitle={lessonWithBlock.lesson.title}
                  blockTitle={lessonWithBlock.block.title}
                  duration={duration}
                />
              </li>
            )
          );
        })}
      </ul>
    </CabinetPageLayout>
  );
}
