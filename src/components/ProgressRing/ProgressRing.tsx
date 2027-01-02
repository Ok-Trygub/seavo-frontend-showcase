import type { FC, ReactNode } from 'react';

import { ringColors, ringSizes } from '@/components/ProgressRing/ProgressRing.styles';
interface ProgressRingProps {
  value: number;
  label?: string;
  size?: 'sm' | 'md' | 'lg';
  tone?: 'brand' | 'success' | 'warning' | 'accent';
  children?: ReactNode;
}
function getProgressRingBackground(
  value: number,
  startColor: string,
  endColor: string,
  thickness: number,
) {
  const angle = `${value * 3.6}deg`;
  const capRadius = `${thickness / 2}px`;
  const radius = `(50% - ${capRadius})`;
  const endX = `calc(50% + ${radius} * sin(${angle}))`;
  const endY = `calc(50% - ${radius} * cos(${angle}))`;
  const createRingEndGradient = (position: string, color: string) =>
    `radial-gradient(circle at ${position}, ${color} ${thickness / 2 - 0.5}px, transparent ${capRadius})`;
  return [
    'linear-gradient(155deg, #ffffff38, transparent 40%, #00152d18)',
    ...(value > 0 && value < 100
      ? [
          createRingEndGradient(`50% ${capRadius}`, startColor),
          createRingEndGradient(`${endX} ${endY}`, endColor),
        ]
      : []),
    `conic-gradient(${startColor}, ${endColor} ${value}%, var(--progress-track) ${value}%)`,
  ].join(', ');
}
const ProgressRing: FC<ProgressRingProps> = ({
  value,
  label,
  size = 'md',
  tone = 'brand',
  children,
}) => {
  const { container, center, thickness } = ringSizes[size];
  const [startColor, endColor] = ringColors[tone];
  return (
    <div
      {...(label
        ? {
            role: 'progressbar',
            'aria-label': label,
            'aria-valuenow': value,
            'aria-valuemin': 0,
            'aria-valuemax': 100,
          }
        : {})}
      className={`progress-ring ${container}`}
      style={{
        padding: thickness,
        background: getProgressRingBackground(value, startColor, endColor, thickness),
      }}
    >
      <span className={`progress-ring-center ${center}`}>{children ?? `${value}%`}</span>
    </div>
  );
};
export default ProgressRing;
