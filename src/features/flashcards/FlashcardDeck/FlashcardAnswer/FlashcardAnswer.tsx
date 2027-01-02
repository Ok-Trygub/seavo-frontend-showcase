import { type FC, useState } from 'react';

import { glassControlClasses } from '@/features/flashcards/FlashcardDeck/FlashcardDeck.styles';
import type { Locale } from '@/locales/config';
import { platformFeatures } from '@/mockData/platformFeatures';
import { useLocale } from '@/providers/locale-provider';
interface FlashcardAnswerProps {
  isVisible: boolean;
  answer: Record<Locale, string>;
}
const answerLanguages: readonly Locale[] = ['en', 'uk'];
const FlashcardAnswer: FC<FlashcardAnswerProps> = ({ answer, isVisible }) => {
  const [answerLanguage, setAnswerLanguage] = useState<Locale>('en');
  const { translate } = useLocale();
  return (
    <div
      id="flashcards-answer"
      hidden={!isVisible}
      className="flashcards-example-answer relative isolate rounded-xl bg-accent-soft p-4 before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:rounded-[inherit] before:bg-(image:--card-surface-gradient) before:shadow-(--tile-glass-shadow) before:opacity-40"
    >
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-[11px] font-bold tracking-widest text-accent uppercase">
          {translate('flashcards.answer')}
        </h3>
        <div role="group" aria-label={translate('flashcards.language')} className="flex gap-1">
          {answerLanguages.map((language) => (
            <button
              key={language}
              type="button"
              aria-pressed={language === answerLanguage}
              onClick={() => setAnswerLanguage(language)}
              className={`${glassControlClasses} cursor-pointer rounded-lg border border-transparent px-2 py-1 text-[11px] leading-4 font-semibold hover:bg-hover aria-pressed:border-accent-border aria-pressed:bg-accent-soft aria-pressed:text-accent`}
            >
              {language === 'uk' ? 'UA' : 'EN'}
            </button>
          ))}
        </div>
      </div>
      <p
        lang={answerLanguage}
        className="mt-3 text-base leading-relaxed font-semibold text-foreground"
      >
        {answer[answerLanguage]}
      </p>
      {platformFeatures.answerExplanation && (
        <h3 className="mt-3 flex min-h-[26px] items-center text-sm font-semibold">
          {translate('flashcards.explanation')}
        </h3>
      )}
    </div>
  );
};
export default FlashcardAnswer;
