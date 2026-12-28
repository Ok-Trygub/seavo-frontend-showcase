'use client';
import { FC, ReactNode } from 'react';
import { createPortal } from 'react-dom';
import type { IconType } from 'react-icons';
import { LuX } from 'react-icons/lu';
import { useCloseOnOutsideClickOrEscape } from '@/hooks/useCloseOnOutsideClickOrEscape/useCloseOnOutsideClickOrEscape';
interface ModalDialogProps {
  title: string;
  icon: IconType;
  children: ReactNode;
  onClose: () => void;
}
const ModalDialog: FC<ModalDialogProps> = ({ title, icon: Icon, children, onClose }) => {
  const dialogRef = useCloseOnOutsideClickOrEscape<HTMLDivElement>(onClose);
  if (typeof document === 'undefined') {
    return null;
  }
  return createPortal(
    <div className="fixed inset-0 z-50 flex overflow-y-auto justify-center bg-(--overlay-background) p-4 backdrop-blur-sm">
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        className="glass-card glass-edge relative my-auto w-full max-w-[360px] rounded-[22px] border bg-(--modal-background) px-6 py-7 backdrop-blur-xl sm:px-7"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Закрити"
          className="absolute top-4 right-4 inline-flex cursor-pointer items-center justify-center rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-hover hover:text-foreground"
        >
          <LuX className="size-4" aria-hidden="true" />
        </button>

        <span className="brand-gradient-diagonal mx-auto grid size-9 place-items-center rounded-[10px] text-on-gradient">
          <Icon size={21} strokeWidth={1.65} aria-hidden />
        </span>
        <h2
          id="modal-title"
          className="mt-3 mb-2 text-center font-heading text-[22px] font-semibold tracking-tight"
        >
          {title}
        </h2>
        {children}
      </div>
    </div>,
    document.body,
  );
};
export default ModalDialog;
