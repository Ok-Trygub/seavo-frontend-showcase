'use client';
import { type FC, useRef, useState } from 'react';
import SectionSwitcher from '@/components/SectionSwitcher/SectionSwitcher';
import { LuBookOpen, LuSearch, LuSigma, LuX } from 'react-icons/lu';
import ReferenceQuickAccess from '@/features/reference/MaritimeReference/ReferenceQuickAccess/ReferenceQuickAccess';
import ReferenceDetailsCard from '@/features/reference/MaritimeReference/ReferenceDetailsCard/ReferenceDetailsCard';
import { maritimeTerms, maritimeFormulas, type ReferenceEntry } from '@/mockData/maritimeReference';
import { useLocale } from '@/providers/locale-provider';
const sections = [
  {
    label: 'reference.dictionary',
    icon: LuBookOpen,
    entries: maritimeTerms,
    search: 'reference.searchTerm',
  },
  {
    label: 'reference.formulas',
    icon: LuSigma,
    entries: maritimeFormulas,
    search: 'reference.searchFormula',
  },
] as const;
function normalizeReferenceSearch(value: string) {
  return value.toLowerCase().replaceAll('−', '-').replaceAll('×', '*').replace(/\s+/g, '');
}
interface MaritimeReferenceProps {
  courseId: string;
}
const MaritimeReference: FC<MaritimeReferenceProps> = ({ courseId }) => {
  const { locale, translate, localize } = useLocale();
  const [section, setSection] = useState<(typeof sections)[number]>(sections[0]);
  const detailsRef = useRef<HTMLElement>(null);
  const [query, setQuery] = useState('');
  const [selectedSymbol, setSelectedSymbol] = useState('');
  const search = normalizeReferenceSearch(query);
  const matchingEntries = section.entries.filter((entry) =>
    [entry.symbol, entry.name.uk, entry.name.en].some((value) =>
      normalizeReferenceSearch(value).includes(search),
    ),
  );
  const selectedEntry =
    matchingEntries.find((entry) => entry.symbol === selectedSymbol) ?? matchingEntries[0];
  function getEntrySubtitle(entry: ReferenceEntry) {
    return entry.unit
      ? `${translate('reference.units')} · ${localize(entry.unit)}`
      : entry.name[locale === 'uk' ? 'en' : 'uk'];
  }
  return (
    <div className="flex min-w-0 flex-col gap-[26px]">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <SectionSwitcher
          label="sidebar.reference"
          options={sections}
          selected={section}
          iconClassName="size-4 shrink-0 max-[360px]:hidden"
          onSelect={(option) => {
            setSection(option);
            setQuery('');
            setSelectedSymbol('');
          }}
        />
        <label className="glass-panel-soft flex h-[39px] min-w-0 items-center gap-2 rounded-[13px] px-3 text-muted-foreground focus-within:ring-1 focus-within:ring-accent max-sm:w-full sm:max-w-[390px] sm:flex-1">
          <LuSearch className="size-4 shrink-0" aria-hidden />
          <input
            type="search"
            aria-label={translate(section.search)}
            placeholder={translate(section.search)}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setSelectedSymbol('');
            }}
            className="min-w-0 flex-1 text-[13px] text-foreground outline-none placeholder:text-muted-foreground [&::-webkit-search-cancel-button]:hidden"
          />
          {query && (
            <button
              type="button"
              aria-label={translate('reference.clear')}
              onClick={() => setQuery('')}
              className="cursor-pointer p-1 hover:text-accent"
            >
              <LuX className="size-4" />
            </button>
          )}
        </label>
      </div>
      {selectedEntry ? (
        <div className="grid min-w-0 items-start gap-5 lg:grid-cols-2">
          <ReferenceDetailsCard
            courseId={courseId}
            entry={selectedEntry}
            detailsRef={detailsRef}
            icon={section.icon}
            subtitle={getEntrySubtitle(selectedEntry)}
          />
          <ReferenceQuickAccess
            entries={matchingEntries}
            selectedSymbol={selectedEntry.symbol}
            icon={section.icon}
            getSubtitle={getEntrySubtitle}
            onSelect={(symbol) => {
              setSelectedSymbol(symbol);
              if (window.matchMedia('(width < 64rem)').matches)
                detailsRef.current?.scrollIntoView({ block: 'start' });
            }}
          />
        </div>
      ) : (
        <p role="status" className="glass-panel-soft rounded-2xl p-6 text-sm text-muted-foreground">
          {translate('reference.empty')}
        </p>
      )}
    </div>
  );
};
export default MaritimeReference;
