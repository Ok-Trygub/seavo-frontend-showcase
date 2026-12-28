export type ProgressBarSize = 'sm' | 'md';
export const progressBarSizeClasses: Record<ProgressBarSize, string> = {
  sm: 'h-[5px]',
  md: 'h-1.5',
};
export type ProgressBarGradient = 'brand' | 'teal' | 'blockBrand' | 'blockTeal';
export const progressBarGradientClasses: Record<ProgressBarGradient, string> = {
  brand: 'brand-gradient',
  teal: 'teal-gradient',
  blockBrand: 'bg-(image:--progress-block-brand)',
  blockTeal: 'bg-(image:--progress-block-teal)',
};
