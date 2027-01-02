'use client';
import { type FC, type ReactNode, useEffect } from 'react';
import { createPortal } from 'react-dom';
import type { IconType } from 'react-icons';
import { LuX } from 'react-icons/lu';

import IconBadge from '@/components/IconBadge/IconBadge';
interface ModalDialogProps {
  title: string;
  icon: IconType;
  compactHeader?: boolean;
  children: ReactNode;
  onClose: () => void;
}
const ModalDialog: FC<ModalDialogProps> = ({
  title,
  icon: Icon,
  compactHeader = false,
  children,
  onClose,
}) => {
  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [onClose]);
  if (typeof document === 'undefined') {
    return null;
  }
  return createPortal(
    <div className="fixed inset-0 z-50 flex overflow-y-auto justify-center bg-(--overlay-background) p-4 backdrop-blur-sm">
      <div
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

        <h2
          id="modal-title"
          className={`mb-2 flex items-center gap-3 pr-7 font-heading leading-tight font-semibold tracking-tight ${compactHeader ? 'text-xl' : 'text-[22px]'}`}
        >
          <IconBadge variant="raised" className="size-8 rounded-[10px] text-accent">
            <Icon size={18} strokeWidth={1.65} aria-hidden />
          </IconBadge>
          {title}
        </h2>
        {children}
      </div>
    </div>,
    document.body,
  );
};
export default ModalDialog;
