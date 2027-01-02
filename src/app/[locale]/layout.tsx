import { notFound } from 'next/navigation';
import { type ReactNode, use } from 'react';

import { type Locale, locales } from '@/locales/config';
import { LocaleProvider } from '@/providers/locale-provider';
interface LocaleLayoutProps {
  children: ReactNode;
  params: Promise<{
    locale: string;
  }>;
}
function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const { locale } = use(params);
  const isLocale = (value: string): value is Locale => locales.includes(value as Locale);
  if (!isLocale(locale)) {
    notFound();
  }
  return <LocaleProvider locale={locale}>{children}</LocaleProvider>;
}
export default LocaleLayout;
