export type PasswordRequirement = {
  id: string;
  label: string;
  isMet: (password: string) => boolean;
};
export const passwordRequirements: PasswordRequirement[] = [
  { id: 'minLength', label: 'At least 8 characters', isMet: (password) => password.length >= 8 },
  {
    id: 'maxLength',
    label: 'No more than 30 characters',
    isMet: (password) => password.length <= 30,
  },
  { id: 'uppercase', label: 'One uppercase letter', isMet: (password) => /[A-Z]/.test(password) },
  { id: 'digit', label: 'One digit', isMet: (password) => /\d/.test(password) },
];
