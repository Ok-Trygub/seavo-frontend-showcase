import type { FC } from 'react';
import { LuChevronDown, LuLayers } from 'react-icons/lu';

import FormattedLessonText from '@/features/lessons/FormattedLessonText/FormattedLessonText';
import type { SelfCheckQuestion } from '@/mockData/types/lessonContent';
interface LessonRecapProps {
  title: string;
  questions: SelfCheckQuestion[];
}
const LessonRecap: FC<LessonRecapProps> = ({ title, questions }) => (
  <section
    data-lesson-recap
    className="continue-card relative isolate col-span-full mt-4 w-full rounded-2xl p-3 before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:rounded-[inherit] before:bg-(--lesson-card-background) before:opacity-50 sm:p-6"
  >
    <h2 className="flex items-center gap-3 font-heading text-base font-semibold text-(--lesson-section-heading) sm:text-lg">
      <LuLayers className="size-5 shrink-0 text-accent" aria-hidden />
      {title}
    </h2>
    <div className="mt-4 grid gap-[7px]">
      {questions.map(({ question, answer }) => (
        <details
          key={question}
          className="group rounded-[10px] bg-(--lesson-inner-card-background)"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-[10px] px-4 py-[9.5px] text-[14.5px] leading-relaxed group-open:rounded-b-none group-open:bg-(--lesson-question-open-background) group-open:pb-1.5 font-semibold text-(--lesson-section-heading) transition-colors group-[:not([open])]:hover:bg-hover/60 focus-visible:outline-2 focus-visible:outline-accent [&::-webkit-details-marker]:hidden">
            {question}
            <LuChevronDown
              className="size-4 shrink-0 text-accent transition-transform group-open:rotate-180"
              aria-hidden
            />
          </summary>
          <p className="pt-1.5 pr-11 pb-3.5 pl-4 text-[13.5px] leading-relaxed text-(--lesson-text)">
            <FormattedLessonText text={answer} />
          </p>
        </details>
      ))}
    </div>
  </section>
);
export default LessonRecap;
