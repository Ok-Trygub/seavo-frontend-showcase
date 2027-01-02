'use client';
import { type FC, useState } from 'react';

import Checkbox from '@/components/Checkbox/Checkbox';
import PrimaryButton from '@/components/PrimaryButton/PrimaryButton';
import type { Locale } from '@/locales/config';
import { useLocale } from '@/providers/locale-provider';
import { type Theme, useTheme } from '@/providers/theme-provider';
const SettingsForm: FC = () => {
  const { locale, translate } = useLocale();
  const { theme } = useTheme();
  const [selectedTheme, setSelectedTheme] = useState<Theme>(theme);
  const [selectedLocale, setSelectedLocale] = useState<Locale>(locale);
  return (
    <div className="glass-card max-w-120 rounded-2xl border border-card-border p-5">
      <h2 className="text-sm font-semibold text-foreground">{translate('settings.theme')}</h2>
      <div className="mt-3 flex flex-col items-start gap-2.5">
        <Checkbox
          label={translate('settings.themeLight')}
          checked={selectedTheme === 'light'}
          onChange={() => setSelectedTheme('light')}
        />
        <Checkbox
          label={translate('settings.themeDark')}
          checked={selectedTheme === 'dark'}
          onChange={() => setSelectedTheme('dark')}
        />
      </div>
      <div className="my-5 h-px bg-border" />
      <h2 className="text-sm font-semibold text-foreground">{translate('settings.language')}</h2>
      <div className="mt-3 flex flex-col items-start gap-2.5">
        <Checkbox
          label="Українська"
          checked={selectedLocale === 'uk'}
          onChange={() => setSelectedLocale('uk')}
        />
        <Checkbox
          label="English"
          checked={selectedLocale === 'en'}
          onChange={() => setSelectedLocale('en')}
        />
      </div>
      <PrimaryButton size="sm" className="mt-6">
        {translate('settings.apply')}
      </PrimaryButton>
    </div>
  );
};
export default SettingsForm;
