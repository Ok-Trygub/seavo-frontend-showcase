import { type FC, type ButtonHTMLAttributes } from 'react';
import {
  buttonBaseClasses,
  buttonSizeClasses,
  buttonToneClasses,
  buttonVariantClasses,
  type ButtonSize,
  type ButtonTone,
  type ButtonVariant,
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
