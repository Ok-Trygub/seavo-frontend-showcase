import { type FC, type InputHTMLAttributes } from 'react';
import { LuCheck } from 'react-icons/lu';
interface CheckboxProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}
const Checkbox: FC<CheckboxProps> = ({ label, className = '', ...props }) => {
  return (
    <label className="inline-flex cursor-pointer items-center gap-2.5">
      <span className="relative inline-flex">
        <input
          type="checkbox"
          className={`peer size-4.5 cursor-pointer appearance-none rounded-[5px] border border-border-strong bg-card transition-colors checked:border-transparent checked:bg-(image:--button-tone-brand) ${className}`}
          {...props}
        />
        <LuCheck
          className="pointer-events-none absolute inset-0 m-auto size-3 text-on-gradient opacity-0 transition-opacity peer-checked:opacity-100"
          aria-hidden="true"
        />
      </span>
      {label && <span className="text-sm text-foreground">{label}</span>}
    </label>
  );
};
export default Checkbox;
