import type { FC } from 'react';
import type { IconType } from 'react-icons';
import { LuCircleCheck } from 'react-icons/lu';

import IconBadge from '@/components/IconBadge/IconBadge';
import type { ReferenceEntry } from '@/mockData/maritimeReference';
import { useLocale } from '@/providers/locale-provider';
interface ReferenceQuickAccessProps {
  entries: ReferenceEntry[];
  selectedSymbol: string;
  icon: IconType;
  getSubtitle: (entry: ReferenceEntry) => string;
  onSelect: (symbol: string) => void;
}
const ReferenceQuickAccess: FC<ReferenceQuickAccessProps> = ({
  entries,
  selectedSymbol,
  icon: Icon,
  getSubtitle,
  onSelect,
}) => {
  const { translate, localize } = useLocale();
  return (
    <section className="glass-panel-soft min-w-0 rounded-2xl px-2.5 pt-4 pb-1 sm:px-4 sm:pt-5">
      <h2 className="mb-3 text-[11px] font-bold tracking-[0.08em] text-accent uppercase">
        {translate('reference.quick')}
      </h2>
      <ul className="divide-y divide-card-border/60">
        {entries.map((entry) => {
          const isSelected = entry.symbol === selectedSymbol;
          return (
            <li key={entry.symbol}>
              <button
                type="button"
                aria-pressed={isSelected}
                onClick={() => onSelect(entry.symbol)}
                className="content-list-action aria-pressed:bg-hover/60"
              >
                <IconBadge className="size-[22px] self-start rounded-[7px] text-accent sm:size-6 sm:self-center">
                  <Icon className="size-[13px] sm:size-[14px]" aria-hidden />
                </IconBadge>
                <span className="flex-1">
                  <span className="block content-list-title">
                    <span className="reference-entry-symbol font-bold text-warning">
                      {entry.symbol}
                    </span>
                    <span className={entry.unit ? 'mx-[4px]' : 'mx-[3px]'}>·</span>
                    {localize(entry.name)}
                  </span>
                  <span className="content-list-description">{getSubtitle(entry)}</span>
                </span>
                {isSelected && (
                  <LuCircleCheck aria-hidden className="ml-auto size-[17px] shrink-0 text-accent" />
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
};
export default ReferenceQuickAccess;
