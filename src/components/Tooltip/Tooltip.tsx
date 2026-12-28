import { FC, ReactNode } from 'react';
type TooltipProps = {
  text: string;
  children: ReactNode;
  className?: string;
};
const Tooltip: FC<TooltipProps> = ({ text, children, className = '' }) => {
  return (
    <span className={`group relative ${className}`}>
      {children}
      <span className="pointer-events-none invisible absolute right-0 top-full z-10 mt-2 w-64 rounded-lg border border-border-strong bg-header px-3 py-2 text-[11px] leading-snug text-foreground opacity-0 transition-opacity duration-150 shadow-(--card-shadow) group-hover:visible group-hover:opacity-100">
        {text}
      </span>
    </span>
  );
};
export default Tooltip;
