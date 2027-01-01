import type { Locale } from '@/locales/config';
import { translate } from '@/locales/translate';
import CabinetPageLayout from '@/features/cabinetNavigation/CabinetPageLayout/CabinetPageLayout';
import ArchivedMaterials from '@/features/archive/ArchivedMaterials/ArchivedMaterials';
interface ArchivePageProps {
  params: Promise<{
    locale: Locale;
  }>;
}
export default async function ArchivePage({ params }: ArchivePageProps) {
  const { locale } = await params;
  return (
    <CabinetPageLayout title={translate(locale, 'sidebar.archive')}>
      <ArchivedMaterials />
    </CabinetPageLayout>
  );
}
