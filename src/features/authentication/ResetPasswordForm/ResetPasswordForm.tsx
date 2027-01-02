'use client';
import { useRouter } from 'next/navigation';
import { type FC } from 'react';
import { useForm, useWatch } from 'react-hook-form';

import PasswordInputField from '@/components/PasswordInputField/PasswordInputField';
import PrimaryButton from '@/components/PrimaryButton/PrimaryButton';
import { passwordRequirements } from '@/features/authentication/helpers/passwordRequirements';
import PasswordRequirements from '@/features/authentication/PasswordRequirements/PasswordRequirements';
type ResetPasswordFormValues = {
  password: string;
  confirmPassword: string;
};
const ResetPasswordForm: FC = () => {
  const router = useRouter();
  const { control, handleSubmit, getValues } = useForm<ResetPasswordFormValues>({
    mode: 'onChange',
    defaultValues: { password: '', confirmPassword: '' },
  });
  const password = useWatch({ control, name: 'password' });
  return (
    <form
      onSubmit={(event) => void handleSubmit(() => router.push('/'))(event)}
      noValidate
      className="flex flex-col gap-1"
    >
      <PasswordInputField
        control={control}
        name="password"
        label="New password"
        placeholder="New password"
        autoComplete="new-password"
        rules={{
          required: 'Required field',
          deps: ['confirmPassword'],
          validate: (value) =>
            passwordRequirements.every((requirement) => requirement.isMet(value)),
        }}
      />

      <PasswordRequirements password={password} />

      <PasswordInputField
        control={control}
        name="confirmPassword"
        label="Confirm password"
        placeholder="Confirm password"
        autoComplete="new-password"
        rules={{
          required: 'Required field',
          validate: (value) => value === getValues('password') || 'Passwords do not match',
        }}
      />

      <PrimaryButton type="submit" size="md" className="mt-6 w-full">
        Reset password
      </PrimaryButton>
    </form>
  );
};
export default ResetPasswordForm;
