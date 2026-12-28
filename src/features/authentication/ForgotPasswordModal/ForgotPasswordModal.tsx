'use client';
import { FC } from 'react';
import { LuKeyRound, LuMail } from 'react-icons/lu';
import ModalDialog from '@/components/ModalDialog/ModalDialog';
import PrimaryButton from '@/components/PrimaryButton/PrimaryButton';
import {
  authButtonClasses,
  authInputClasses,
  authInputIconClasses,
} from '@/features/authentication/auth.styles';
interface ForgotPasswordModalProps {
  email: string;
  readOnly?: boolean;
  onClose: () => void;
}
const ForgotPasswordModal: FC<ForgotPasswordModalProps> = ({ email, onClose, readOnly }) => (
  <ModalDialog onClose={onClose} title="Забули пароль?" icon={LuKeyRound}>
    <p className="text-center text-sm leading-5 text-muted-foreground">
      Введіть адресу електронної пошти, щоб отримати посилання для відновлення пароля.
    </p>
    <div className="my-5">
      <label htmlFor="reset-email" className="block text-xs font-medium">
        Імейл
      </label>
      <div className="relative mt-1">
        <LuMail className={authInputIconClasses} aria-hidden />
        <input
          id="reset-email"
          type="email"
          autoComplete={readOnly ? 'off' : 'email'}
          readOnly={readOnly}
          defaultValue={email}
          placeholder="guest@test.com"
          className={`${authInputClasses} pr-3!`}
          autoFocus
        />
      </div>
    </div>
    <PrimaryButton tone="brand" className={authButtonClasses}>
      Надіслати посилання
    </PrimaryButton>
    <button
      type="button"
      onClick={onClose}
      className="mx-auto mt-4 block cursor-pointer text-[13px] font-medium text-accent hover:underline"
    >
      Повернутися до входу
    </button>
  </ModalDialog>
);
export default ForgotPasswordModal;
