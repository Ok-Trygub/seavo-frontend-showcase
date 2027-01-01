'use client';
import { useState, type FC } from 'react';
import { LuCalendarDays, LuClock, LuMessagesSquare, LuSettings2 } from 'react-icons/lu';
import ModalDialog from '@/components/ModalDialog/ModalDialog';
import StudyPlanForm from '@/features/studentDashboard/StudyPlanCard/StudyPlanForm/StudyPlanForm';
import { useLearningSession } from '@/providers/learning-session-provider';
import SecondaryButton from '@/components/SecondaryButton/SecondaryButton';
import { useLocale } from '@/providers/locale-provider';
const StudyPlanCard: FC = () => {
  const { locale, translate } = useLocale();
  const { plan, setPlan } = useLearningSession();
  const [isEditing, setIsEditing] = useState(false);
  const totalMinutes = plan.minutesPerDay * plan.daysPerWeek;
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  const weeklyStudyDuration = [
    hours ? translate('studyPlan.hours', { count: hours }) : '',
    minutes ? translate('studyPlan.minutes', { count: minutes }) : '',
  ]
    .filter(Boolean)
    .join(' ');
  const studyPlanDetails = [
    {
      label: 'studyPlan.daily',
      icon: LuClock,
      value: translate('studyPlan.minutes', { count: plan.minutesPerDay }),
    },
    {
      label: 'studyPlan.frequency',
      icon: LuCalendarDays,
      value: translate('studyPlan.days', { count: plan.daysPerWeek }),
    },
    {
      label: 'studyPlan.target',
      icon: LuMessagesSquare,
      value: plan.targetDate
        ? new Intl.DateTimeFormat(locale, {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            timeZone: 'UTC',
          }).format(new Date(plan.targetDate))
        : translate('studyPlan.unspecified'),
    },
  ] as const;
  return (
    <section className="study-plan-card @container glass-panel-soft flex min-w-0 flex-col gap-4 rounded-2xl p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="dashboard-action-title flex items-center gap-2 text-[11px] font-bold tracking-[0.08em] text-accent uppercase">
          <LuCalendarDays className="size-4" aria-hidden />
          {translate('studyPlan.title')}
        </h2>
        <SecondaryButton
          size="xs"
          variant="tinted"
          aria-haspopup="dialog"
          onClick={() => setIsEditing(true)}
        >
          <LuSettings2 className="size-4" aria-hidden />
          {translate('studyPlan.settings')}
        </SecondaryButton>
      </div>
      <div
        className="grid content-start gap-3 text-[13px] leading-[1.4] font-medium text-(--plan-text) grid-cols-1"
        aria-live="polite"
      >
        <div className="dashboard-pace flex flex-wrap items-center gap-3 rounded-[13px] border border-(--plan-line) [background:linear-gradient(150deg,#2cddd415,#5595f209),var(--plan-well)] p-3 text-xs leading-[1.4] shadow-[inset_0_1px_#ffffff0b,0_3px_8px_#00000008]">
          <LuClock className="size-[22px] text-(--plan-sea)" strokeWidth={1.5} aria-hidden />
          <div className="flex flex-col gap-1">
            {translate('studyPlan.pace')}
            <p className="font-heading text-[clamp(16px,4.3cqw,24px)] leading-[1.26] font-semibold tracking-[-0.4px] text-foreground tabular-nums">
              {weeklyStudyDuration}
            </p>
            {translate('studyPlan.weekly')}
          </div>
        </div>
        <dl className="grid auto-rows-fr divide-y divide-(--plan-line)">
          {studyPlanDetails.map(({ label, icon: Icon, value }) => (
            <div
              key={label}
              className="flex min-w-0 items-center gap-1.5 py-2 @min-[481px]:gap-2.5"
            >
              <dt className="flex items-center gap-1.5 text-[11px] @min-[481px]:gap-2.5 @min-[481px]:text-xs">
                <Icon className="size-4 shrink-0 text-(--plan-sea)" aria-hidden />
                {translate(label)}
              </dt>
              <dd className="ml-auto text-[13px] text-foreground font-semibold whitespace-nowrap">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
      {isEditing && (
        <ModalDialog
          compactHeader
          title={translate('studyPlan.title')}
          icon={LuCalendarDays}
          onClose={() => setIsEditing(false)}
        >
          <StudyPlanForm
            plan={plan}
            onSave={(nextPlan) => {
              setPlan(nextPlan);
              setIsEditing(false);
            }}
          />
        </ModalDialog>
      )}
    </section>
  );
};
export default StudyPlanCard;
