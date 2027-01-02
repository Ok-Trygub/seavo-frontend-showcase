import Link from 'next/link';
import type { ComponentPropsWithoutRef, FC } from 'react';

import {
  buttonBaseClasses,
  type ButtonSize,
  buttonSizeClasses,
  buttonToneClasses,
  buttonVariantClasses,
} from '@/components/PrimaryButton/PrimaryButton.styles';
import { secondaryButtonVariantClasses } from '@/components/SecondaryButton/SecondaryButton.styles';
type ButtonLinkProps = ComponentPropsWithoutRef<typeof Link> & {
  size?: ButtonSize;
  variant?: 'gradient' | 'glass' | 'tinted';
};
const ButtonLink: FC<ButtonLinkProps> = ({
  size = 'sm',
  variant = 'gradient',
  className = '',
  ...props
}) => {
  const surface =
    variant === 'gradient'
      ? `${buttonVariantClasses.gradient} ${buttonToneClasses.electric}`
      : secondaryButtonVariantClasses[variant];
  return (
    <Link
      {...props}
      className={`${buttonBaseClasses} ${surface} ${buttonSizeClasses[size]} ${className}`}
    />
  );
};
export default ButtonLink;
