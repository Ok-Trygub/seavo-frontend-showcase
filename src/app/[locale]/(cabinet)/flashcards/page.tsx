import type { Locale } from '@/locales/config';
import { translate } from '@/locales/translate';
import CabinetPageLayout from '@/features/cabinetNavigation/CabinetPageLayout/CabinetPageLayout';
import FlashcardDeck from '@/features/flashcards/FlashcardDeck/FlashcardDeck';
interface FlashcardsPageProps {
  params: Promise<{
    locale: Locale;
  }>;
}
export default async function FlashcardsPage({ params }: FlashcardsPageProps) {
  const { locale } = await params;
  return (
    <CabinetPageLayout title={translate(locale, 'sidebar.flashcards')}>
      <FlashcardDeck />
    </CabinetPageLayout>
  );
}
