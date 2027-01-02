import type { ComponentPropsWithoutRef, FC } from 'react';

import { badgeSurfaces } from '@/components/IconBadge/IconBadge.styles';
interface IconBadgeProps extends ComponentPropsWithoutRef<'span'> {
  variant?: keyof typeof badgeSurfaces;
  tone?: 'blue' | 'green' | 'amber' | 'steel' | 'indigo';
}
const IconBadge: FC<IconBadgeProps> = ({
  variant = 'glass',
  tone = 'blue',
  className = '',
  children,
  ...props
}) => (
  <span
    aria-hidden
    data-tone={tone}
    className={`${badgeSurfaces[variant]} ${className}`}
    {...props}
  >
    {children}
  </span>
);
export default IconBadge;
