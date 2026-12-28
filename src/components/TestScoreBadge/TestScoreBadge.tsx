import { FC } from 'react';
interface TestScoreBadgeProps {
  score: number;
  isPassed: boolean;
}
const TestScoreBadge: FC<TestScoreBadgeProps> = ({ score, isPassed }) => (
  <span
    className={`inline-flex w-12 shrink-0 items-center justify-center rounded-full border bg-(image:--score-pill-surface) shadow-(--score-pill-highlight) py-0.5 text-[11px] font-semibold tabular-nums ${isPassed ? 'border-success-border bg-success-soft text-success' : 'border-warning-border bg-warning-soft text-warning'}`}
  >
    {score}%
  </span>
);
export default TestScoreBadge;
