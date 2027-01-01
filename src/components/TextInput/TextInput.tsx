import { type FC, type InputHTMLAttributes } from 'react';
interface TextInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: boolean;
}
const TextInput: FC<TextInputProps> = ({ label, error = false, id, className = '', ...props }) => {
  return (
    <>
      {label && (
        <label htmlFor={id} className="mb-1.5 block text-[12px] text-muted-foreground">
          {label}
        </label>
      )}
      <input
        id={id}
        aria-invalid={error || undefined}
        className={`glass-card h-10 w-full cursor-text rounded-lg border bg-card px-3.5 text-[12px] text-foreground transition-colors duration-200 placeholder:text-muted-foreground focus:outline-none ${error ? 'border-error' : 'border-card-border focus:border-input-focus-border'} ${className}`}
        {...props}
      />
    </>
  );
};
export default TextInput;
