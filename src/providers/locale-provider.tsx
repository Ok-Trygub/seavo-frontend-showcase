'use client';
import {
  createContext,
  type FC,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  type ReactNode,
} from 'react';
import { usePathname, useRouter } from 'next/navigation';
import type { Locale } from '@/locales/config';
import type { TranslationKey } from '@/locales/index';
import { translate as translateForLocale, type TranslationPlaceholders } from '@/locales/translate';
import type { LocalizedText } from '@/mockData/types/course';
interface LocaleContextValue {
  locale: Locale;
  setLocale: (nextLocale: Locale) => void;
  translate: (key: TranslationKey, placeholders?: TranslationPlaceholders) => string;
  localize: (localizedText: LocalizedText) => string;
}
const LocaleContext = createContext<LocaleContextValue | null>(null);
type LocaleProviderProps = {
  locale: Locale;
  children: ReactNode;
};
export const LocaleProvider: FC<LocaleProviderProps> = ({ locale, children }) => {
  const router = useRouter();
  const pathname = usePathname();
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);
  const setLocale = useCallback(
    (nextLocale: Locale) => {
      if (nextLocale === locale) return;
      const pathSegments = pathname.split('/');
      pathSegments[1] = nextLocale;
      router.replace(pathSegments.join('/'));
    },
    [locale, pathname, router],
  );
  const translate = useCallback(
    (key: TranslationKey, placeholders?: TranslationPlaceholders) =>
      translateForLocale(locale, key, placeholders),
    [locale],
  );
  const localize = useCallback((localizedText: LocalizedText) => localizedText[locale], [locale]);
  const localeContextValue = useMemo(
    () => ({ locale, setLocale, translate, localize }),
    [locale, setLocale, translate, localize],
  );
  return <LocaleContext.Provider value={localeContextValue}>{children}</LocaleContext.Provider>;
};
export const useLocale = () => {
  const localeContext = useContext(LocaleContext);
  if (!localeContext) {
    throw new Error('useLocale must be used within LocaleProvider');
  }
  return localeContext;
};
