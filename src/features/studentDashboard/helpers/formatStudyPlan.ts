import type { Locale } from '@/locales/config';
import { translate } from '@/locales/translate';
export function formatStudyPlanDate(date: string, locale: Locale) {
  return new Intl.DateTimeFormat(locale, {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(date));
}
export function formatWeeklyDuration(totalMinutes: number, locale: Locale) {
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return [
    hours ? translate(locale, 'studyPlan.hours', { count: hours }) : '',
    minutes ? translate(locale, 'studyPlan.minutes', { count: minutes }) : '',
  ]
    .filter(Boolean)
    .join(' ');
}
