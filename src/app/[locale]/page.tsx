import { redirect } from 'next/navigation';
type LocaleRootPageProps = {
  params: Promise<{
    locale: string;
  }>;
};
async function LocaleRootPage({ params }: LocaleRootPageProps) {
  const { locale } = await params;
  redirect(`/${locale}/main`);
}
export default LocaleRootPage;
