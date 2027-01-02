import type { Locale } from '@/locales/config';
import { en } from '@/locales/en';
import { type TranslationKey, uk } from '@/locales/uk';
export type { TranslationKey };
export const dictionaries: Record<Locale, Record<TranslationKey, string>> = {
  uk,
  en,
};
