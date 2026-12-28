'use client';
import { FC, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm, type UseFormRegister } from 'react-hook-form';
import PrimaryButton from '@/components/PrimaryButton/PrimaryButton';
import { LuMail, LuLockKeyhole, LuEye, LuEyeOff } from 'react-icons/lu';
import {
  authInputClasses,
  authInputIconClasses,
  authButtonClasses,
} from '@/features/authentication/auth.styles';
import TwoFactorAuthenticationModal from '@/features/authentication/TwoFactorAuthenticationModal/TwoFactorAuthenticationModal';
import ForgotPasswordModal from '@/features/authentication/ForgotPasswordModal/ForgotPasswordModal';
type LoginFormValues = {
  email: string;
  password: string;
};
const emailAddressPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const validationErrorClasses = 'mt-1 text-xs text-error';
type LoginFormProps = {
  guestAccount?: Readonly<LoginFormValues> | null;
};
function getLoginFields(
  guestAccount: LoginFormProps['guestAccount'],
  register: UseFormRegister<LoginFormValues>,
) {
  if (guestAccount)
    return {
      email: { value: guestAccount.email, readOnly: true, autoComplete: 'off' },
      password: { value: guestAccount.password, readOnly: true, autoComplete: 'off' },
    };
  return {
    email: {
      autoComplete: 'email',
      ...register('email', {
        required: 'Введіть електронну пошту',
        minLength: { value: 8, message: 'Адреса має містити щонайменше 8 символів' },
        pattern: {
          value: emailAddressPattern,
          message: 'Введіть адресу у форматі guest@test.com',
        },
      }),
    },
    password: {
      autoComplete: 'current-password',
      ...register('password', {
        required: 'Введіть пароль',
        minLength: { value: 8, message: 'Мінімум 8 символів' },
      }),
    },
  };
}
const LoginForm: FC<LoginFormProps> = ({ guestAccount }) => {
  const router = useRouter();
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const {
    register,
    formState: { errors },
    handleSubmit,
    getValues,
  } = useForm<LoginFormValues>({
    mode: 'onChange',
    defaultValues: guestAccount ?? { email: '', password: '' },
  });
  const fields = getLoginFields(guestAccount, register);
  const [isTwoFactorModalOpen, setIsTwoFactorModalOpen] = useState(false);
  const [isForgotPasswordModalOpen, setIsForgotPasswordModalOpen] = useState(false);
  return (
    <form
      autoComplete={guestAccount ? 'off' : undefined}
      onSubmit={
        guestAccount
          ? (event) => {
              event.preventDefault();
              router.push('/uk/main');
            }
          : handleSubmit(() => setIsTwoFactorModalOpen(true))
      }
      noValidate
      className="flex flex-col gap-4 text-sm"
    >
      <div>
        <label className="block text-xs font-medium" htmlFor="login-email">
          Імейл
        </label>
        <div className="relative mt-1">
          <LuMail className={authInputIconClasses} aria-hidden />
          <input
            id="login-email"
            type="email"
            placeholder="guest@test.com"
            className={authInputClasses}
            aria-invalid={!!errors.email}
            aria-describedby="email-error"
            {...fields.email}
          />
        </div>
        <p id="email-error" aria-live="polite" className={validationErrorClasses}>
          {errors.email?.message}
        </p>
      </div>
      <div>
        <div className="flex flex-wrap items-center justify-between gap-1">
          <label className="block text-xs font-medium" htmlFor="login-password">
            Пароль
          </label>
          <button
            type="button"
            onClick={() => setIsForgotPasswordModalOpen(true)}
            className="cursor-pointer text-xs font-medium text-accent hover:underline"
          >
            Забули пароль?
          </button>
        </div>
        <div className="relative mt-1">
          <LuLockKeyhole className={authInputIconClasses} aria-hidden />
          <input
            id="login-password"
            type={isPasswordVisible ? 'text' : 'password'}
            placeholder="••••••••"
            className={authInputClasses}
            aria-invalid={!!errors.password}
            aria-describedby="password-error"
            {...fields.password}
          />
          <button
            type="button"
            aria-label={isPasswordVisible ? 'Приховати пароль' : 'Показати пароль'}
            onClick={() => setIsPasswordVisible((wasPasswordVisible) => !wasPasswordVisible)}
            className="absolute inset-y-0 right-0 grid w-12 cursor-pointer place-items-center rounded-xl text-muted-foreground hover:text-accent"
          >
            {isPasswordVisible ? (
              <LuEyeOff size={20} aria-hidden />
            ) : (
              <LuEye size={20} aria-hidden />
            )}
          </button>
        </div>
        <p id="password-error" aria-live="polite" className={validationErrorClasses}>
          {errors.password?.message}
        </p>
      </div>
      <PrimaryButton type="submit" tone="brand" className={authButtonClasses}>
        Увійти
      </PrimaryButton>

      {isTwoFactorModalOpen && (
        <TwoFactorAuthenticationModal
          email={getValues('email')}
          onClose={() => setIsTwoFactorModalOpen(false)}
        />
      )}

      {isForgotPasswordModalOpen && (
        <ForgotPasswordModal
          readOnly={!!guestAccount}
          email={getValues('email')}
          onClose={() => setIsForgotPasswordModalOpen(false)}
        />
      )}
    </form>
  );
};
export default LoginForm;
