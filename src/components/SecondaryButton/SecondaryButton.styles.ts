export type SecondaryButtonVariant = 'glass' | 'tinted' | 'hairline' | 'ghost';
export const secondaryButtonVariantClasses: Record<SecondaryButtonVariant, string> = {
  glass:
    'text-(--button-secondary-text) bg-(image:--button-secondary-surface) shadow-(--button-secondary-highlight) hover:bg-(image:--button-secondary-surface-hover) active:bg-none active:bg-(--button-active-surface) disabled:bg-none disabled:shadow-none disabled:bg-hover disabled:text-muted-foreground',
  tinted:
    'text-(--button-secondary-tinted-text) bg-(image:--button-secondary-tinted-surface) shadow-(--button-secondary-tinted-highlight) hover:bg-(image:--button-secondary-tinted-surface-hover) active:bg-none active:bg-(--button-active-surface) disabled:bg-none disabled:shadow-none disabled:bg-hover disabled:text-muted-foreground',
  hairline:
    'border border-border-strong text-muted-foreground hover:border-card-border hover:bg-hover hover:text-foreground active:bg-(--button-active-surface) disabled:border-transparent disabled:bg-hover disabled:text-muted-foreground',
  ghost:
    'text-muted-foreground hover:bg-hover hover:text-foreground active:bg-(--button-active-surface) disabled:bg-hover disabled:text-muted-foreground',
};
