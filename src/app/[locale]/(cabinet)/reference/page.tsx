import CabinetPageLayout from '@/features/cabinetNavigation/CabinetPageLayout/CabinetPageLayout';
import MaritimeReference from '@/features/reference/MaritimeReference/MaritimeReference';
import type { Locale } from '@/locales/config';
import { translate } from '@/locales/translate';
import { courseDetail } from '@/mockData/courseDetail';
type ReferencePageProps = {
  params: Promise<{
    locale: Locale;
  }>;
};
async function ReferencePage({ params }: ReferencePageProps) {
  const { locale } = await params;
  return (
    <CabinetPageLayout title={translate(locale, 'sidebar.reference')}>
      <MaritimeReference courseId={courseDetail.id} />
    </CabinetPageLayout>
  );
}
export default ReferencePage;
