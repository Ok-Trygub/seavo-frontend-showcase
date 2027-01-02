import type { IconType } from 'react-icons';

import type { TranslationKey } from '@/locales/index';
import { useLocale } from '@/providers/locale-provider';
interface SectionOption {
  label: TranslationKey;
  icon: IconType;
}
interface SectionSwitcherProps<T extends SectionOption> {
  label: TranslationKey;
  options: readonly T[];
  selected: T;
  onSelect: (option: T) => void;
  iconClassName?: string;
}
function SectionSwitcher<T extends SectionOption>({
  label,
  options,
  selected,
  onSelect,
  iconClassName = 'size-4',
}: SectionSwitcherProps<T>) {
  const { translate } = useLocale();
  return (
    <div role="group" aria-label={translate(label)} className="section-switch">
      {options.map((option) => (
        <button
          type="button"
          key={option.label}
          aria-pressed={option.label === selected.label}
          onClick={() => {
            if (option.label !== selected.label) onSelect(option);
          }}
        >
          <option.icon className={iconClassName} aria-hidden />
          {translate(option.label)}
        </button>
      ))}
    </div>
  );
}
export default SectionSwitcher;
