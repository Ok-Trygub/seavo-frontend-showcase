import CabinetPageLayout from '@/features/cabinetNavigation/CabinetPageLayout/CabinetPageLayout';
import SettingsForm from '@/features/studentSettings/SettingsForm/SettingsForm';
import type { Locale } from '@/locales/config';
import { translate } from '@/locales/translate';
interface SettingsPageProps {
  params: Promise<{
    locale: Locale;
  }>;
}
async function SettingsPage({ params }: SettingsPageProps) {
  const { locale } = await params;
  return (
    <CabinetPageLayout title={translate(locale, 'settings.title')}>
      <SettingsForm />
    </CabinetPageLayout>
  );
}
export default SettingsPage;
