'use client';
import { FC } from 'react';
import { LuShieldCheck } from 'react-icons/lu';
import ModalDialog from '@/components/ModalDialog/ModalDialog';
import PrimaryButton from '@/components/PrimaryButton/PrimaryButton';
import { authButtonClasses } from '@/features/authentication/auth.styles';
interface TwoFactorAuthenticationModalProps {
  email: string;
  onClose: () => void;
}
const TwoFactorAuthenticationModal: FC<TwoFactorAuthenticationModalProps> = ({
  email,
  onClose,
}) => (
  <ModalDialog onClose={onClose} title="Підтвердження входу" icon={LuShieldCheck}>
    <p id="code-hint" className="text-center text-sm leading-5 text-muted-foreground">
      Введіть шестизначний код, який ми надіслали на адресу
      <span className="mt-1 block font-medium text-foreground [overflow-wrap:anywhere]">
        {email}
      </span>
    </p>
    <input
      id="two-factor-code"
      aria-label="Код підтвердження"
      aria-describedby="code-hint"
      type="text"
      inputMode="numeric"
      autoComplete="one-time-code"
      maxLength={6}
      placeholder="000000"
      autoFocus
      className="my-5 h-9 w-full rounded-[10px] border border-border-strong bg-background/70 pl-[0.55em] text-center text-lg font-semibold tracking-[0.55em] tabular-nums shadow-inner placeholder:text-muted-foreground focus:border-input-focus-border focus:outline-none"
    />
    <PrimaryButton tone="brand" className={authButtonClasses}>
      Підтвердити вхід
    </PrimaryButton>
    <div className="mt-4 flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1 text-[13px] text-muted-foreground">
      Не отримали код?
      <button type="button" className="cursor-pointer font-medium text-accent hover:underline">
        Надіслати ще раз
      </button>
    </div>
  </ModalDialog>
);
export default TwoFactorAuthenticationModal;
