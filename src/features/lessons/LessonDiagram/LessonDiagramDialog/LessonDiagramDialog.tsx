'use client';
import { type FC, type ReactNode, useEffect, useRef } from 'react';
import { LuX } from 'react-icons/lu';

import { useLocale } from '@/providers/locale-provider';
interface LessonDiagramDialogProps {
  children: ReactNode;
  onClose: () => void;
}
const LessonDiagramDialog: FC<LessonDiagramDialogProps> = ({ children, onClose }) => {
  const { translate } = useLocale();
  const dialogRef = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const article = dialog.closest('article');
    const updateDialogMaxWidth = () => {
      if (article) dialog.style.maxWidth = `${article.clientWidth}px`;
    };
    updateDialogMaxWidth();
    const observer = new ResizeObserver(updateDialogMaxWidth);
    if (article) observer.observe(article);
    dialog.showModal();
    const page = document.documentElement;
    const previousOverflowY = page.style.overflowY;
    page.style.overflowY = 'hidden';
    return () => {
      observer.disconnect();
      page.style.overflowY = previousOverflowY;
    };
  }, []);
  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onCancel={(event) => event.preventDefault()}
      aria-label={translate('lesson.enlargedDiagram')}
      className="fixed inset-0 m-auto max-h-[92dvh] w-[min(800px,calc(100vw-1rem))] overflow-auto overscroll-contain rounded-2xl border border-card-border bg-(--lesson-card-background) p-0 shadow-2xl backdrop:bg-black/65 backdrop:backdrop-blur-[2px]"
    >
      <div className="p-2 sm:p-3">
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label={translate('lesson.closeDiagram')}
          className="mb-2 ml-auto grid size-5 -translate-y-1 cursor-pointer place-items-center rounded-lg bg-accent-soft text-accent hover:bg-accent-border"
        >
          <LuX className="size-4" aria-hidden />
        </button>
        <div className="max-h-[calc(92dvh-4.25rem)] overflow-auto rounded-xl bg-white p-2">
          <div className="min-w-[570px]">{children}</div>
        </div>
      </div>
    </dialog>
  );
};
export default LessonDiagramDialog;
