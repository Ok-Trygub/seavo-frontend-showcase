import { FC } from 'react';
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
        <span className="font-semibold text-(--lesson-glossary-term)">{glossaryEntry.term}</span>
        <span className="text-[14px] text-(--lesson-muted)">{glossaryEntry.def}</span>
      </div>
    ))}
  </div>
);
export default LessonGlossary;
