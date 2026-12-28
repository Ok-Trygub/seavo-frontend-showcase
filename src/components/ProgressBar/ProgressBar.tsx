import { FC } from 'react';
import {
  progressBarGradientClasses,
  progressBarSizeClasses,
  type ProgressBarGradient,
  type ProgressBarSize,
} from '@/components/ProgressBar/ProgressBar.styles';
type ProgressBarProps = {
  value: number;
  gradient?: ProgressBarGradient;
  size?: ProgressBarSize;
  label?: string;
  segmented?: boolean;
};
const ProgressBar: FC<ProgressBarProps> = ({
  value,
  gradient = 'brand',
  size = 'md',
  label,
  segmented = false,
}) => {
  const progressPercent = Math.min(100, Math.max(0, value));
  const segmentCount = segmented ? 8 : 1;
  return (
    <div
      role="progressbar"
      aria-valuenow={progressPercent}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label}
      className={`flex w-full min-w-0 gap-1.5 ${progressBarSizeClasses[size]}`}
    >
      {Array.from({ length: segmentCount }, (_, segmentIndex) => (
        <span
          key={segmentIndex}
          className="relative min-w-0 flex-1 overflow-hidden rounded-full bg-progress-track"
        >
          <span
            className={`absolute inset-y-0 rounded-full ${progressBarGradientClasses[gradient]}`}
            style={{ left: `${-segmentIndex * 100}%`, width: `${progressPercent * segmentCount}%` }}
          />
        </span>
      ))}
    </div>
  );
};
export default ProgressBar;
