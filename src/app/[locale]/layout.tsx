import { use, type ReactNode } from 'react';
import { notFound } from 'next/navigation';
import { locales, type Locale } from '@/locales/config';
import { LocaleProvider } from '@/providers/locale-provider';
export default function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{
    locale: string;
  }>;
}) {
  const { locale } = use(params);
  const isLocale = (value: string): value is Locale => locales.includes(value as Locale);
  if (!isLocale(locale)) {
    notFound();
  }
  return <LocaleProvider locale={locale}>{children}</LocaleProvider>;
}
