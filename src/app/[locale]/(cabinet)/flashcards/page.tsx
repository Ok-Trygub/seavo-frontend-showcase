import CabinetPageLayout from '@/features/cabinetNavigation/CabinetPageLayout/CabinetPageLayout';
import FlashcardDeck from '@/features/flashcards/FlashcardDeck/FlashcardDeck';
import type { Locale } from '@/locales/config';
import { translate } from '@/locales/translate';
interface FlashcardsPageProps {
  params: Promise<{
    locale: Locale;
  }>;
}
async function FlashcardsPage({ params }: FlashcardsPageProps) {
  const { locale } = await params;
  return (
    <CabinetPageLayout title={translate(locale, 'sidebar.flashcards')}>
      <FlashcardDeck />
    </CabinetPageLayout>
  );
}
export default FlashcardsPage;
