import { type FC } from 'react';
interface TestScoreBadgeProps {
  score: number;
  isPassed: boolean;
}
const TestScoreBadge: FC<TestScoreBadgeProps> = ({ score, isPassed }) => (
  <span
    data-tone={isPassed ? 'success' : 'warning'}
    className={`test-score-badge flex h-5.5 w-10 shrink-0 items-center justify-center rounded-[11px] bg-current/10 bg-(image:--card-surface-gradient) p-0 text-center text-[11px] leading-none font-semibold proportional-nums shadow-[inset_0_1px_3px_var(--card-border),0_2px_5px_-3px_rgb(0_0_0/0.18)] ${isPassed ? 'text-success' : 'text-warning'}`}
  >
    {score}%
  </span>
);
export default TestScoreBadge;
