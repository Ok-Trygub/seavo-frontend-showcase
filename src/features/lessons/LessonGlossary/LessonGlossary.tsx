import { type FC } from 'react';

import type { GlossaryRow } from '@/mockData/types/lessonContent';
interface LessonGlossaryProps {
  rows: GlossaryRow[];
}
const LessonGlossary: FC<LessonGlossaryProps> = ({ rows }) => (
  <div className="grid gap-2">
    {rows.map((glossaryEntry) => (
      <div
        key={glossaryEntry.term}
        className="grid gap-1 rounded-xl border border-(--lesson-inner-card-border) bg-(--lesson-inner-card-background) p-3 sm:grid-cols-[210px_1fr] sm:gap-4"
      >
        <span className="text-[14px] font-semibold text-(--lesson-glossary-term) sm:text-[15px]">
          {glossaryEntry.term.split(/\s+(?=\()/).map((part, index) =>
            index === 0 ? (
              part
            ) : (
              <span key={index} className="-mt-0.5 block text-[13px] font-normal sm:text-[14px]">
                {part}
              </span>
            ),
          )}
        </span>
        <span className="text-[14px] text-(--lesson-muted)">{glossaryEntry.definition}</span>
      </div>
    ))}
  </div>
);
export default LessonGlossary;
