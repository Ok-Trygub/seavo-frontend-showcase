export const ringSizes = {
  sm: { container: 'size-[55px]', center: 'grid place-items-center text-sm', thickness: 5 },
  md: {
    container: 'size-15 sm:size-16',
    center: 'grid place-items-center text-[15px] sm:text-[17px]',
    thickness: 5,
  },
  lg: {
    container: 'size-[50px] sm:size-[90px]',
    center:
      'flex items-baseline justify-center text-lg leading-[34px] sm:text-[27px] sm:leading-[74px]',
    thickness: 8,
  },
};
export const ringColors = {
  brand: ['var(--gradient-from)', 'var(--gradient-to)'],
  success: ['var(--success-text)', 'var(--success-text)'],
  warning: ['var(--warning-text)', 'var(--warning-text)'],
  accent: ['var(--accent-ring-start)', 'var(--accent-ring-end)'],
} as const;
