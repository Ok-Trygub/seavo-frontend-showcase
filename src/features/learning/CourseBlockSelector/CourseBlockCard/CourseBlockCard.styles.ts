import type { ComponentProps } from 'react';
import type { IconType } from 'react-icons';
import {
  PiBoatDuotone,
  PiBookOpenDuotone,
  PiClipboardTextDuotone,
  PiCompassRoseDuotone,
  PiCraneTowerDuotone,
  PiDropHalfDuotone,
  PiLifebuoyDuotone,
  PiToolboxDuotone,
} from 'react-icons/pi';

import type IconBadge from '@/components/IconBadge/IconBadge';
import CargoHoldIcon from '@/features/learning/CourseBlockSelector/CourseBlockCard/CargoHoldIcon/CargoHoldIcon';
import type { CourseBlockIcon } from '@/mockData/types/course';
type CourseBlockIconConfig = {
  icon: IconType;
  size?: number;
  color: string;
  tone: NonNullable<ComponentProps<typeof IconBadge>['tone']>;
};
export const courseBlockIcons: Record<CourseBlockIcon, CourseBlockIconConfig> = {
  book: { icon: PiBookOpenDuotone, tone: 'blue', color: 'text-accent' },
  ship: { icon: PiBoatDuotone, color: 'text-accent', tone: 'blue' },
  crane: { icon: PiCraneTowerDuotone, color: 'text-warning', tone: 'amber' },
  hold: { icon: CargoHoldIcon, size: 25, color: 'text-(--topic-crew-icon)', tone: 'steel' },
  water: { icon: PiDropHalfDuotone, color: 'text-success', tone: 'green' },
  tools: { icon: PiToolboxDuotone, color: 'text-warning', tone: 'amber' },
  lifebuoy: { icon: PiLifebuoyDuotone, color: 'text-success', tone: 'green' },
  compass: { icon: PiCompassRoseDuotone, color: 'text-accent', tone: 'blue' },
  clipboard: {
    icon: PiClipboardTextDuotone,
    color: 'text-(--topic-crew-icon)',
    tone: 'indigo',
  },
};
export const blockCardBaseClasses =
  'flex w-[min(82%,280px)] shrink-0 snap-start cursor-pointer items-center gap-4 rounded-2xl border p-3.5 text-left transition-colors duration-200 focus-visible:outline-offset-[-3px] sm:w-full';
export const blockCardSelectionClasses = {
  selected:
    'border-accent/60 bg-accent-soft bg-(image:--course-block-current-volume) shadow-(--course-block-edge-shadow)',
  unselected: 'glass-panel-soft hover:border-accent-border hover:bg-hover/60',
};
