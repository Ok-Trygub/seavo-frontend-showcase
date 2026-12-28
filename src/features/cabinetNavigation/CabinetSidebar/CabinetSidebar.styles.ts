export type SidebarItemState = 'active' | 'inactive';
export const sidebarPanelClasses =
  'glass-card flex flex-col gap-1 rounded-2xl border border-card-border p-1.5';
export const navigationItemBaseClasses =
  'flex w-full cursor-pointer flex-col items-center gap-1.5 rounded-xl border border-transparent px-1 py-2.5 text-center text-[10px] leading-tight font-medium transition-colors';
export const navigationItemClassesByState: Record<SidebarItemState, string> = {
  active: 'sidebar-active-rim text-foreground [&>svg]:text-accent',
  inactive: 'text-muted-foreground hover:bg-hover hover:text-foreground',
};
