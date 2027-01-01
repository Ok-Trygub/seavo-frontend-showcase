export type SidebarItemState = 'active' | 'inactive';
export const sidebarClasses =
  'hidden w-20 shrink-0 self-start sm:block [@media(min-height:650px)]:sticky top-20 z-30';
export const sidebarPanelClasses =
  'glass-panel-soft flex flex-col gap-0.5 rounded-2xl p-1.5 max-sm:rounded-l-none max-sm:bg-background max-sm:p-3.5';
export const navigationItemBaseClasses =
  'flex h-[46px] w-full min-w-0 shrink-0 cursor-pointer items-center gap-3.5 rounded-xl border border-transparent px-3.5 text-sm leading-tight font-medium transition-colors disabled:cursor-default sm:h-[55px] sm:flex-col sm:justify-center sm:gap-1 sm:px-0 sm:text-center sm:text-[10px]';
export const navigationItemClassesByState: Record<SidebarItemState, string> = {
  active: 'sidebar-active-rim text-foreground [&>svg]:text-accent',
  inactive:
    'text-muted-foreground hover:bg-hover hover:text-foreground disabled:hover:bg-transparent disabled:hover:text-muted-foreground',
};
export const getNavigationItemClasses = (isActive: boolean) =>
  `${navigationItemBaseClasses} ${isActive ? navigationItemClassesByState.active : navigationItemClassesByState.inactive}`;
