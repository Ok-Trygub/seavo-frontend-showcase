import { type FC, type ReactNode } from 'react';

import CabinetSidebar from '@/features/cabinetNavigation/CabinetSidebar/CabinetSidebar';
import { myCourses } from '@/mockData/dashboard';
interface CabinetPageLayoutProps {
  title?: string;
  children: ReactNode;
}
const CabinetPageLayout: FC<CabinetPageLayoutProps> = ({ title, children }) => (
  <div className="flex w-full max-w-320 flex-col gap-9">
    {title && (
      <h1 className="font-heading text-2xl font-medium text-foreground sm:pl-25">{title}</h1>
    )}

    <div className="flex flex-1 gap-5">
      <CabinetSidebar courses={myCourses} />
      <main className="flex min-w-0 flex-1 flex-col gap-8">{children}</main>
    </div>
  </div>
);
export default CabinetPageLayout;
