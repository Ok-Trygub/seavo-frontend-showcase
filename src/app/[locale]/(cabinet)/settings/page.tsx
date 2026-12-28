import type { Locale } from '@/locales/config';
import { translate } from '@/locales/translate';
import CabinetPageLayout from '@/features/cabinetNavigation/CabinetPageLayout/CabinetPageLayout';
import SettingsForm from '@/features/studentSettings/SettingsForm/SettingsForm';
interface SettingsPageProps {
  params: Promise<{
    locale: Locale;
  }>;
}
export default async function SettingsPage({ params }: SettingsPageProps) {
  const { locale } = await params;
  return (
    <CabinetPageLayout title={translate(locale, 'settings.title')}>
      <SettingsForm />
    </CabinetPageLayout>
  );
}
