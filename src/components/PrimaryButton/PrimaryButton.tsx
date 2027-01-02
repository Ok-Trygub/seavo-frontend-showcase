import { type ButtonHTMLAttributes, type FC } from 'react';

import {
  buttonBaseClasses,
  type ButtonSize,
  buttonSizeClasses,
  type ButtonTone,
  buttonToneClasses,
  type ButtonVariant,
  buttonVariantClasses,
} from '@/components/PrimaryButton/PrimaryButton.styles';
interface PrimaryButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  tone?: ButtonTone;
  size?: ButtonSize;
}
const PrimaryButton: FC<PrimaryButtonProps> = ({
  variant = 'gradient',
  tone = 'electric',
  size = 'md',
  type = 'button',
  className = '',
  ...props
}) => {
  const buttonToneStyles = variant === 'gradient' ? buttonToneClasses[tone] : '';
  return (
    <button
      type={type}
      className={`${buttonBaseClasses} ${buttonVariantClasses[variant]} ${buttonToneStyles} ${buttonSizeClasses[size]} ${className}`}
      {...props}
    />
  );
};
export default PrimaryButton;
