import type { Locale } from '@/locales/config';
import { translate } from '@/locales/translate';
import { courseDetail } from '@/mockData/courseDetail';
import CabinetPageLayout from '@/features/cabinetNavigation/CabinetPageLayout/CabinetPageLayout';
import MaritimeReference from '@/features/reference/MaritimeReference/MaritimeReference';
type ReferencePageProps = {
  params: Promise<{
    locale: Locale;
  }>;
};
export default async function ReferencePage({ params }: ReferencePageProps) {
  const { locale } = await params;
  return (
    <CabinetPageLayout title={translate(locale, 'sidebar.reference')}>
      <MaritimeReference courseId={courseDetail.id} />
    </CabinetPageLayout>
  );
}
