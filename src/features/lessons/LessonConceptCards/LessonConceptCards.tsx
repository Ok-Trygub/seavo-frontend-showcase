import { type FC } from 'react';
import type { IconType } from 'react-icons';
import { LuBox, LuDroplets, LuFilter } from 'react-icons/lu';

import type { ConceptCard, ConceptCardIcon } from '@/mockData/types/lessonContent';
interface LessonConceptCardsProps {
  conceptCards: ConceptCard[];
}
const iconsByConcept: Record<ConceptCardIcon, IconType> = {
  filter: LuFilter,
  box: LuBox,
  droplets: LuDroplets,
};
const LessonConceptCards: FC<LessonConceptCardsProps> = ({ conceptCards }) => (
  <div className="grid gap-3 sm:grid-cols-3">
    {conceptCards.map((conceptCard) => {
      const ConceptIcon = iconsByConcept[conceptCard.icon];
      return (
        <div
          key={conceptCard.title}
          data-lesson-concept-card
          className="rounded-2xl border border-(--lesson-inner-card-border) bg-(--lesson-inner-card-background) p-4"
        >
          <span className="grid size-9 place-items-center rounded-[10px] bg-(--lesson-term-soft) text-(--lesson-icon)">
            <ConceptIcon className="size-4.5" aria-hidden="true" />
          </span>
          <h3 className="mt-2.5 font-semibold text-(--lesson-heading)">{conceptCard.title}</h3>
          <p className="mt-1 text-[14px] text-(--lesson-muted)">{conceptCard.text}</p>
        </div>
      );
    })}
  </div>
);
export default LessonConceptCards;
