import ArchivedMaterials from '@/features/archive/ArchivedMaterials/ArchivedMaterials';
import CabinetPageLayout from '@/features/cabinetNavigation/CabinetPageLayout/CabinetPageLayout';
import type { Locale } from '@/locales/config';
import { translate } from '@/locales/translate';
interface ArchivePageProps {
  params: Promise<{
    locale: Locale;
  }>;
}
async function ArchivePage({ params }: ArchivePageProps) {
  const { locale } = await params;
  return (
    <CabinetPageLayout title={translate(locale, 'sidebar.archive')}>
      <ArchivedMaterials />
    </CabinetPageLayout>
  );
}
export default ArchivePage;
