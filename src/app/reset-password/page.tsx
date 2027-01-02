import { LuAnchor } from 'react-icons/lu';

import IconBadge from '@/components/IconBadge/IconBadge';
import ResetPasswordForm from '@/features/authentication/ResetPasswordForm/ResetPasswordForm';
function ResetPasswordPage() {
  return (
    <main className="page-glow flex min-h-dvh w-full items-center justify-center bg-background px-6">
      <div className="glass-card w-full max-w-100 rounded-2xl border glass-edge p-7">
        <div className="flex items-center gap-3">
          <IconBadge variant="gradient">
            <LuAnchor className="size-4.5" />
          </IconBadge>
          <span className="font-heading text-lg font-medium tracking-[0.04em] text-foreground">
            SEAVO
          </span>
        </div>

        <h1 className="mt-6 font-heading text-2xl font-medium text-foreground">Reset password</h1>
        <p className="mt-1.5 text-[12px] leading-relaxed text-muted-foreground">
          Create a new password for your account
        </p>

        <div className="mt-7">
          <ResetPasswordForm />
        </div>
      </div>
    </main>
  );
}
export default ResetPasswordPage;
