import type { Locale } from '@/locales/config';
import { dictionaries, type TranslationKey } from '@/locales/index';
export type TranslationPlaceholders = Record<string, string | number>;
export const translate = (
  locale: Locale,
  key: TranslationKey,
  placeholders?: TranslationPlaceholders,
) => {
  const translationTemplate = dictionaries[locale][key];
  if (!placeholders) {
    return translationTemplate;
  }
  return Object.entries(placeholders).reduce(
    (result, [placeholderName, placeholderValue]) =>
      result.replaceAll(`{${placeholderName}}`, String(placeholderValue)),
    translationTemplate,
  );
};
