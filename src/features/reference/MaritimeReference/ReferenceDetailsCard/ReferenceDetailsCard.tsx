import type { FC, Ref } from 'react';
import type { IconType } from 'react-icons';

import ButtonLink from '@/components/ButtonLink/ButtonLink';
import IconBadge from '@/components/IconBadge/IconBadge';
import SecondaryButton from '@/components/SecondaryButton/SecondaryButton';
import Tooltip from '@/components/Tooltip/Tooltip';
import type { ReferenceEntry } from '@/mockData/maritimeReference';
import { useLocale } from '@/providers/locale-provider';
interface ReferenceDetailsCardProps {
  courseId: string;
  entry: ReferenceEntry;
  icon: IconType;
  subtitle: string;
  detailsRef: Ref<HTMLElement>;
}
const ReferenceDetailsCard: FC<ReferenceDetailsCardProps> = ({
  courseId,
  entry,
  icon: Icon,
  subtitle,
  detailsRef,
}) => {
  const { locale, translate, localize } = useLocale();
  return (
    <section
      ref={detailsRef}
      aria-live="polite"
      className="continue-card scroll-mt-20 lg:w-[90%] flex min-w-0 flex-col items-start gap-[18px] rounded-2xl p-5 lg:sticky lg:top-20"
    >
      <div className="flex w-full items-center justify-between gap-2">
        <span className="reference-entry-symbol font-heading text-[26px] font-semibold text-warning">
          {entry.symbol}
        </span>
        <IconBadge className="size-9 rounded-xl text-accent">
          <Icon className="size-5" aria-hidden />
        </IconBadge>
      </div>
      <div className="-mt-2 mb-1">
        <h2 className="font-heading text-xl leading-tight font-semibold">{localize(entry.name)}</h2>
        <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
      </div>
      <div
        data-reference-note={!entry.unit}
        className="glass-panel-soft w-full rounded-xl px-4 pt-3 pb-4 shadow-[inset_0_1px_1px_rgb(255_255_255/0.1),0_4px_12px_rgb(0_20_45/0.09)] before:opacity-55"
      >
        <h3 className="text-[11px] font-bold tracking-[0.08em] text-accent uppercase">
          {translate(entry.unit ? 'reference.conditions' : 'reference.notes')}
        </h3>
        <p className="mt-2 text-sm leading-relaxed">{localize(entry.description)}</p>
        {entry.unit && (
          <p className="mt-3 font-heading text-base font-semibold">{localize(entry.example)}</p>
        )}
      </div>
      {entry.lessonId ? (
        <ButtonLink
          href={`/${locale}/courses/${courseId}/lessons/${entry.lessonId}`}
          target="_blank"
          rel="noopener noreferrer"
          variant="tinted"
          className="mt-1.5 self-end"
        >
          {translate('reference.toLesson')}
        </ButtonLink>
      ) : (
        <Tooltip
          text={translate('reference.lessonInDevelopment')}
          placement="top"
          width="content"
          className="mt-1.5 inline-flex cursor-not-allowed self-end"
        >
          <SecondaryButton size="sm" variant="tinted" disabled className="pointer-events-none">
            {translate('reference.toLesson')}
          </SecondaryButton>
        </Tooltip>
      )}
    </section>
  );
};
export default ReferenceDetailsCard;
