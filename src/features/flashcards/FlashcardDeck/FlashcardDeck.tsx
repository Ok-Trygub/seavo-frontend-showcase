'use client';
import { type FC, useState } from 'react';
import { LuChevronLeft, LuChevronRight } from 'react-icons/lu';

import PrimaryButton from '@/components/PrimaryButton/PrimaryButton';
import SecondaryButton from '@/components/SecondaryButton/SecondaryButton';
import FlashcardAnswer from '@/features/flashcards/FlashcardDeck/FlashcardAnswer/FlashcardAnswer';
import { glassControlClasses } from '@/features/flashcards/FlashcardDeck/FlashcardDeck.styles';
import TopicFilters from '@/features/learning/TopicFilters/TopicFilters';
import { flashcards } from '@/mockData/flashcards';
import type { LearningTopicFilter } from '@/mockData/learningTopics';
import { useLocale } from '@/providers/locale-provider';
const FlashcardDeck: FC = () => {
  const [selectedTopic, setSelectedTopic] = useState<LearningTopicFilter>('all');
  const [questionIndex, setQuestionIndex] = useState(0);
  const [isAnswerVisible, setAnswerVisible] = useState(false);
  const { translate } = useLocale();
  const questions = flashcards.filter(
    ({ topic }) => selectedTopic === 'all' || topic === selectedTopic,
  );
  const currentQuestion = questions[questionIndex];
  function handleQuestionSelect(index: number) {
    setQuestionIndex(index);
    setAnswerVisible(false);
  }
  return (
    <div className="mx-auto grid w-full max-w-[820px] min-w-0 grid-cols-1 gap-[26px]">
      <TopicFilters
        selectedTopic={selectedTopic}
        allLabel={translate('flashcards.all')}
        onSelect={(topic) => {
          if (topic === selectedTopic) return;
          setSelectedTopic(topic);
          handleQuestionSelect(0);
        }}
      />
      {currentQuestion && (
        <section className="glass-panel-soft grid gap-4 rounded-2xl p-4 sm:gap-6 sm:p-6">
          <div className="grid gap-4 sm:gap-6" aria-live="polite" aria-atomic="true">
            <div className="flex items-center justify-between gap-3">
              <span className="text-[11px] font-bold tracking-widest text-accent uppercase">
                {translate(`topics.${currentQuestion.topic}`)}
              </span>
              <span className="flashcards-question-control rounded-full border border-card-border bg-hover bg-(image:--score-pill-surface) px-3 py-1 text-xs font-semibold tabular-nums shadow-(--score-pill-highlight)">
                {questionIndex + 1} / {questions.length}
              </span>
            </div>
            <h2
              key={currentQuestion.question}
              lang="en"
              className="h-[5lh] min-w-0 max-w-[36ch] overflow-y-auto [overflow-wrap:anywhere] sm:h-[4lh] font-heading text-[17px] leading-[1.4] font-semibold text-foreground sm:text-[22px] xl:text-[26px]"
            >
              {currentQuestion.question}
            </h2>
          </div>
          <div className="mt-[22px] flex flex-wrap items-center justify-between gap-2">
            <PrimaryButton
              size="sm"
              aria-expanded={isAnswerVisible}
              aria-controls="flashcards-answer"
              onClick={() => setAnswerVisible((visible) => !visible)}
            >
              {translate(isAnswerVisible ? 'flashcards.hide' : 'flashcards.show')}
            </PrimaryButton>
            <div className="ml-auto flex gap-2">
              <SecondaryButton
                size="sm"
                variant="glass"
                className={`${glassControlClasses} flashcards-question-control size-9 p-0!`}
                aria-label={translate('flashcards.previous')}
                onClick={() =>
                  handleQuestionSelect((questionIndex + questions.length - 1) % questions.length)
                }
              >
                <LuChevronLeft className="size-4" aria-hidden />
              </SecondaryButton>
              <SecondaryButton
                size="sm"
                variant="glass"
                className={`${glassControlClasses} flashcards-question-control size-9 p-0!`}
                aria-label={translate('flashcards.next')}
                onClick={() => handleQuestionSelect((questionIndex + 1) % questions.length)}
              >
                <LuChevronRight className="size-4" aria-hidden />
              </SecondaryButton>
            </div>
          </div>
          <FlashcardAnswer answer={currentQuestion.answer} isVisible={isAnswerVisible} />
        </section>
      )}
    </div>
  );
};
export default FlashcardDeck;
