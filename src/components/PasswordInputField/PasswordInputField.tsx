'use client';
import { InputHTMLAttributes, useState } from 'react';
import {
  Controller,
  type Control,
  type ControllerProps,
  type FieldValues,
  type Path,
} from 'react-hook-form';
import { LuEye, LuEyeOff } from 'react-icons/lu';
import TextInput from '@/components/TextInput/TextInput';
interface PasswordInputFieldProps<
  T extends FieldValues,
> extends InputHTMLAttributes<HTMLInputElement> {
  control: Control<T>;
  name: Path<T>;
  rules?: ControllerProps<T, Path<T>>['rules'];
  label?: string;
}
const PasswordInputField = <T extends FieldValues>({
  control,
  name,
  rules,
  label,
  ...inputProps
}: PasswordInputFieldProps<T>) => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  return (
    <Controller
      name={name}
      control={control}
      rules={rules}
      render={({ field, fieldState }) => (
        <div>
          <div className="relative">
            <TextInput
              id={name}
              label={label}
              {...inputProps}
              type={isPasswordVisible ? 'text' : 'password'}
              name={field.name}
              value={field.value}
              onChange={field.onChange}
              error={!!fieldState.error}
              className="pr-10"
            />
            <button
              type="button"
              onClick={() => setIsPasswordVisible((isPasswordVisible) => !isPasswordVisible)}
              aria-label={isPasswordVisible ? 'Hide password' : 'Show password'}
              className="absolute right-3 bottom-0 flex h-10 cursor-pointer items-center text-muted-foreground transition-colors hover:text-foreground"
            >
              {isPasswordVisible ? (
                <LuEyeOff className="size-4" aria-hidden="true" />
              ) : (
                <LuEye className="size-4" aria-hidden="true" />
              )}
            </button>
          </div>
          <p className="mt-0.5 min-h-4 text-[10px] leading-4 font-bold text-error">
            {fieldState.error?.message}
          </p>
        </div>
      )}
    />
  );
};
export default PasswordInputField;
