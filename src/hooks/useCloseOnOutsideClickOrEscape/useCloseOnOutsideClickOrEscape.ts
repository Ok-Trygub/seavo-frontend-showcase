import { useEffect, useRef } from 'react';
export const useCloseOnOutsideClickOrEscape = <T extends HTMLElement>(
  onClose: () => void,
  isEnabled = true,
) => {
  const dismissibleElementRef = useRef<T>(null);
  const closeHandlerRef = useRef(onClose);
  useEffect(() => {
    closeHandlerRef.current = onClose;
  }, [onClose]);
  useEffect(() => {
    if (!isEnabled) {
      return;
    }
    const closeOnOutsidePointerDown = (event: PointerEvent) => {
      if (!dismissibleElementRef.current?.contains(event.target as Node)) {
        closeHandlerRef.current();
      }
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeHandlerRef.current();
      }
    };
    document.addEventListener('pointerdown', closeOnOutsidePointerDown);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('pointerdown', closeOnOutsidePointerDown);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [isEnabled]);
  return dismissibleElementRef;
};
