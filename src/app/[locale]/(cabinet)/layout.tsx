import type { ReactNode } from 'react';
import CabinetHeader from '@/features/cabinetNavigation/CabinetHeader/CabinetHeader';
interface CabinetLayoutProps {
  children: ReactNode;
}
export default function CabinetLayout({ children }: CabinetLayoutProps) {
  return (
    <>
      <CabinetHeader />
      <div className="page-glow cabinet-ocean flex min-h-dvh flex-1 justify-center px-4 pt-24 pb-4">
        {children}
      </div>
    </>
  );
}
