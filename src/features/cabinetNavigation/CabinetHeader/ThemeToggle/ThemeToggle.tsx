'use client';
import { type FC } from 'react';
import { LuMoon, LuSun } from 'react-icons/lu';

import { useLocale } from '@/providers/locale-provider';
import { useTheme } from '@/providers/theme-provider';
const ThemeToggle: FC = () => {
  const { theme, toggleTheme } = useTheme();
  const { translate } = useLocale();
  const themeSwitchLabel =
    theme === 'dark' ? translate('theme.switchToLight') : translate('theme.switchToDark');
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={themeSwitchLabel}
      title={themeSwitchLabel}
      className="inline-flex cursor-pointer items-center justify-center rounded-lg p-2 text-(--icon-highlight) transition-colors hover:bg-hover"
    >
      {theme === 'dark' ? (
        <LuSun className="size-5" aria-hidden="true" />
      ) : (
        <LuMoon className="size-5" aria-hidden="true" />
      )}
    </button>
  );
};
export default ThemeToggle;
