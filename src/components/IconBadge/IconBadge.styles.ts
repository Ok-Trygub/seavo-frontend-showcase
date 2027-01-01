const glassSurface =
  'enamel-icon grid shrink-0 place-items-center bg-current/10 bg-(image:--card-surface-gradient)';
export const badgeSurfaces = {
  glass: `${glassSurface} shadow-[inset_0_1px_3px_var(--card-border),0_2px_5px_-3px_rgb(0_0_0/0.18)]`,
  raised: `${glassSurface} shadow-[inset_0_1px_2px_rgb(255_255_255/0.22),inset_0_1px_3px_var(--card-border),inset_0_-2px_4px_rgb(0_20_45/0.12),0_2px_5px_-3px_rgb(0_0_0/0.18)]`,
  gradient:
    'inline-flex size-8 shrink-0 items-center justify-center rounded-lg text-on-gradient brand-gradient-diagonal',
};
