import type { ReactNode } from 'react';

import CabinetHeader from '@/features/cabinetNavigation/CabinetHeader/CabinetHeader';
import LearningSessionProvider from '@/providers/learning-session-provider';
interface CabinetLayoutProps {
  children: ReactNode;
}
function CabinetLayout({ children }: CabinetLayoutProps) {
  return (
    <LearningSessionProvider>
      <CabinetHeader />
      <div className="page-glow cabinet-ocean flex min-h-dvh flex-1 justify-center px-4 pt-24 pb-4">
        {children}
      </div>
    </LearningSessionProvider>
  );
}
export default CabinetLayout;
