import { type FC, type ReactNode } from 'react';
type TooltipProps = {
  text: string;
  children: ReactNode;
  className?: string;
  placement?: 'bottom' | 'aboveIcon' | 'top' | 'topLeft' | 'topOffset';
  width?: 'default' | 'content' | 'compact';
};
const positions = {
  bottom: 'top-full mt-2 right-0',
  aboveIcon: 'bottom-[calc(50%+12px)] right-0',
  top: 'bottom-[calc(100%+6px)] right-0',
  topLeft: 'bottom-[calc(100%+6px)] left-0',
  topOffset: 'bottom-[calc(100%+6px)] -right-8',
};
const widths = {
  default: 'w-64 max-w-[calc(100vw-5rem)]',
  content: 'w-max',
  compact: 'w-[min(232px,65vw)]',
};
const Tooltip: FC<TooltipProps> = ({
  text,
  children,
  className = '',
  placement = 'bottom',
  width = 'default',
}) => {
  return (
    <span className={`group/tooltip relative ${className}`}>
      {children}
      <span
        className={`pointer-events-none invisible absolute z-10 rounded-lg border border-border-strong bg-header px-3 py-2 text-[11px] leading-snug text-foreground opacity-0 transition-opacity duration-150 shadow-(--card-shadow) group-hover/tooltip:visible group-hover/tooltip:opacity-100 group-focus-within/tooltip:visible group-focus-within/tooltip:opacity-100 ${positions[placement]} ${widths[width]}`}
      >
        {text}
      </span>
    </span>
  );
};
export default Tooltip;
