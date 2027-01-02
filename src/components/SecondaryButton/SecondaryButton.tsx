import { type ButtonHTMLAttributes, type FC } from 'react';

import {
  buttonBaseClasses,
  type ButtonSize,
  buttonSizeClasses,
} from '@/components/PrimaryButton/PrimaryButton.styles';
import {
  type SecondaryButtonVariant,
  secondaryButtonVariantClasses,
} from '@/components/SecondaryButton/SecondaryButton.styles';
interface SecondaryButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: SecondaryButtonVariant;
  size?: ButtonSize;
}
const SecondaryButton: FC<SecondaryButtonProps> = ({
  variant = 'glass',
  size = 'md',
  type = 'button',
  className = '',
  ...props
}) => {
  return (
    <button
      type={type}
      className={`${buttonBaseClasses} ${secondaryButtonVariantClasses[variant]} ${buttonSizeClasses[size]} ${className}`}
      {...props}
    />
  );
};
export default SecondaryButton;
