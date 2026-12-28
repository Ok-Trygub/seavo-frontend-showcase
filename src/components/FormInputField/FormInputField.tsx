import { InputHTMLAttributes } from 'react';
import {
  Controller,
  type Control,
  type ControllerProps,
  type FieldValues,
  type Path,
} from 'react-hook-form';
import TextInput from '@/components/TextInput/TextInput';
interface FormInputFieldProps<T extends FieldValues> extends InputHTMLAttributes<HTMLInputElement> {
  control: Control<T>;
  name: Path<T>;
  rules?: ControllerProps<T, Path<T>>['rules'];
  label?: string;
}
const errorMessageClasses = 'mt-0.5 min-h-4 text-[10px] font-bold leading-4 text-error';
const FormInputField = <T extends FieldValues>({
  control,
  name,
  rules,
  label,
  ...inputProps
}: FormInputFieldProps<T>) => {
  return (
    <Controller
      name={name}
      control={control}
      rules={rules}
      render={({ field, fieldState }) => (
        <div>
          <TextInput
            id={name}
            label={label}
            {...inputProps}
            name={field.name}
            value={field.value}
            onChange={field.onChange}
            error={!!fieldState.error}
          />
          <p className={errorMessageClasses}>{fieldState.error?.message}</p>
        </div>
      )}
    />
  );
};
export default FormInputField;
