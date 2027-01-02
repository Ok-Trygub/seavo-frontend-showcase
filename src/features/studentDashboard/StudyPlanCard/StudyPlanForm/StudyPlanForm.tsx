import type { FC, FormEvent } from 'react';

import PrimaryButton from '@/components/PrimaryButton/PrimaryButton';
import TextInput from '@/components/TextInput/TextInput';
import type { StudyPlan } from '@/mockData/learningSession';
import { useLocale } from '@/providers/locale-provider';
interface StudyPlanFormProps {
  plan: StudyPlan;
  onSave: (plan: StudyPlan) => void;
}
const StudyPlanForm: FC<StudyPlanFormProps> = ({ plan, onSave }) => {
  const { translate } = useLocale();
  function handleStudyPlanSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    onSave({
      minutesPerDay: Number(fields.get('minutes')),
      daysPerWeek: Number(fields.get('days')),
      targetDate: String(fields.get('date') ?? ''),
    });
  }
  return (
    <form
      onSubmit={handleStudyPlanSubmit}
      className="mt-5 grid min-w-0 grid-cols-1 gap-4 text-[11px] text-muted-foreground"
    >
      <label>
        {translate('studyPlan.minutesPerDay')}
        <TextInput
          className="mt-1.5 block min-w-0"
          type="number"
          name="minutes"
          min={5}
          max={240}
          required
          defaultValue={plan.minutesPerDay}
        />
      </label>
      <label>
        {translate('studyPlan.daysPerWeek')}
        <TextInput
          className="mt-1.5 block min-w-0"
          type="number"
          name="days"
          min={1}
          max={7}
          required
          defaultValue={plan.daysPerWeek}
        />
      </label>
      <label>
        {translate('studyPlan.date')}
        <TextInput
          className="mt-1.5 block min-w-0"
          type="date"
          name="date"
          defaultValue={plan.targetDate}
        />
      </label>
      <div className="mt-1 flex justify-end">
        <PrimaryButton type="submit" size="sm">
          {translate('studyPlan.apply')}
        </PrimaryButton>
      </div>
    </form>
  );
};
export default StudyPlanForm;
