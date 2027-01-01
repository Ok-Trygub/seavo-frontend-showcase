import { type FC, type ButtonHTMLAttributes } from 'react';
import {
  buttonBaseClasses,
  buttonSizeClasses,
  type ButtonSize,
} from '@/components/PrimaryButton/PrimaryButton.styles';
import {
  secondaryButtonVariantClasses,
  type SecondaryButtonVariant,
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
