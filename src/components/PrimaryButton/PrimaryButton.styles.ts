export type ButtonVariant = 'gradient' | 'outline' | 'ghost';
export type ButtonTone = 'brand' | 'electric' | 'amber' | 'aurora' | 'sapphire';
export type ButtonSize = 'xs' | 'sm' | 'md';
export const buttonBaseClasses =
  'inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:pointer-events-none';
export const buttonToneClasses: Record<ButtonTone, string> = {
  brand: 'button-tone-brand',
  electric: 'button-tone-electric',
  amber: 'button-tone-amber',
  aurora: 'button-tone-aurora',
  sapphire: 'button-tone-sapphire',
};
export const buttonVariantClasses: Record<ButtonVariant, string> = {
  gradient:
    'button-volume hover:filter-(--button-hover-filter) hover:shadow-(--button-volume-shadow-hover) active:filter-(--button-active-filter) active:shadow-(--button-volume-shadow) disabled:bg-none disabled:bg-hover disabled:text-muted-foreground disabled:shadow-none',
  outline:
    'border border-border-strong text-foreground hover:bg-hover active:bg-(--button-active-surface)',
  ghost:
    'text-muted-foreground hover:bg-hover hover:text-foreground active:bg-(--button-active-surface) active:text-foreground',
};
export const buttonSizeClasses: Record<ButtonSize, string> = {
  xs: 'px-3.5 py-1 text-[12px] font-medium',
  sm: 'px-5 py-1.5 text-[13px] font-medium',
  md: 'px-6 py-2 text-[15px] font-medium',
};
