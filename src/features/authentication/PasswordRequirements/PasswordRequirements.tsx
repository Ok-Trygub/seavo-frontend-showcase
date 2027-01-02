import { type FC } from 'react';
import { LuCheck } from 'react-icons/lu';

import { passwordRequirements } from '@/features/authentication/helpers/passwordRequirements';
interface PasswordRequirementsProps {
  password: string;
}
const PasswordRequirements: FC<PasswordRequirementsProps> = ({ password }) => (
  <ul className="-mt-0.5 mb-1.5 flex flex-col gap-1">
    {passwordRequirements.map(({ id, label, isMet }) => (
      <li
        key={id}
        className={`flex items-center gap-1.5 text-[11px] transition-colors ${isMet(password) ? 'text-accent' : 'text-muted-foreground'}`}
      >
        <LuCheck className="size-3.5 shrink-0" aria-hidden="true" />
        {label}
      </li>
    ))}
  </ul>
);
export default PasswordRequirements;
