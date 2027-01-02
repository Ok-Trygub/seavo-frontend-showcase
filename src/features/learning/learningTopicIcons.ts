import type { IconType } from 'react-icons';
import {
  PiBoatDuotone,
  PiCompassRoseDuotone,
  PiCraneTowerDuotone,
  PiUsersThreeDuotone,
} from 'react-icons/pi';

import type { LearningTopic } from '@/mockData/learningTopics';
export const learningTopicIcons = {
  cargo: { icon: PiCraneTowerDuotone, color: 'text-warning', tone: 'amber' },
  stability: { icon: PiBoatDuotone, color: 'text-success', tone: 'green' },
  crew: { icon: PiUsersThreeDuotone, color: 'text-(--topic-crew-icon)', tone: 'indigo' },
  navigation: { icon: PiCompassRoseDuotone, color: 'text-accent', tone: 'blue' },
} as const satisfies Record<
  LearningTopic,
  {
    icon: IconType;
    color: string;
    tone: string;
  }
>;
