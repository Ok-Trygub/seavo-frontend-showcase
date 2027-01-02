import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { FC } from 'react';
import type { IconType } from 'react-icons';

import { getNavigationItemClasses } from '@/features/cabinetNavigation/CabinetSidebar/CabinetSidebar.styles';
import type { TranslationKey } from '@/locales/index';
import { useLocale } from '@/providers/locale-provider';
export type NavigationItem = {
  path: string;
  icon: IconType;
  label: TranslationKey;
};
type NavigationLinkProps = {
  item: NavigationItem;
  onNavigate: () => void;
};
const NavigationLink: FC<NavigationLinkProps> = ({
  item: { path, icon: Icon, label },
  onNavigate,
}) => {
  const { locale, translate } = useLocale();
  const pathname = usePathname();
  const href = `/${locale}/${path}`;
  const isActive = pathname === href || pathname.startsWith(`${href}/`);
  return (
    <Link
      href={href}
      onClick={onNavigate}
      className={getNavigationItemClasses(isActive)}
      aria-current={isActive ? 'page' : undefined}
    >
      <Icon className="size-5" aria-hidden />
      {translate(label)}
    </Link>
  );
};
export default NavigationLink;
