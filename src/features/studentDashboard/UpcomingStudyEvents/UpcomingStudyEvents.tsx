'use client';
import { FC } from 'react';
import { LuCalendarDays } from 'react-icons/lu';
import { useLocale } from '@/providers/locale-provider';
import type { StudyEvent } from '@/mockData/types/course';
type UpcomingStudyEventsProps = {
  events: StudyEvent[];
};
const UpcomingStudyEvents: FC<UpcomingStudyEventsProps> = ({ events }) => {
  const { translate, localize } = useLocale();
  return (
    <section className="rounded-2xl border border-(--tile-glass-border) bg-(--tile-glass-background) bg-(image:--tile-glass-surface) shadow-(--tile-glass-shadow) p-4">
      <h2 className="mb-4 flex items-center gap-2 text-[11px] font-bold tracking-[0.08em] text-accent uppercase">
        <LuCalendarDays className="size-4" aria-hidden />
        {translate('events.title')}
      </h2>
      <ul className="flex flex-col gap-2.5">
        {events.map((event) => (
          <li key={event.id} className="flex items-center gap-3">
            <span className="shrink-0 rounded-md bg-(--date-chip-background) bg-(image:--date-chip-surface) shadow-(--date-chip-highlight) px-2 py-1 text-[11px] font-medium text-accent">
              {localize(event.date)}
            </span>
            <span className="min-w-0 truncate text-sm text-foreground">
              <span className="font-semibold">{localize(event.kind)}</span>
              {' — '}
              {localize(event.title)}
            </span>
            <span className="ml-auto shrink-0 text-[13px] text-muted-foreground">{event.time}</span>
          </li>
        ))}
      </ul>
    </section>
  );
};
export default UpcomingStudyEvents;
