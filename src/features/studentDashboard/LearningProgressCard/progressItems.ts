import { PiBookBookmarkDuotone, PiCardsDuotone } from 'react-icons/pi';

import { flashcards } from '@/mockData/flashcards';
import { maritimeFormulas, maritimeTerms } from '@/mockData/maritimeReference';
import { platformFeatures } from '@/mockData/platformFeatures';
import type { CourseBlock } from '@/mockData/types/course';
export function getAdditionalProgressItems(_blocks: CourseBlock[], _totalLessons: number) {
  return [
    {
      label: 'sidebar.reference',
      icon: PiBookBookmarkDuotone,
      color: 'text-success',
      tone: 'green',
      count: maritimeTerms.length + maritimeFormulas.length,
      total: null,
      path: 'reference',
    },
    {
      label: 'sidebar.flashcards',
      icon: PiCardsDuotone,
      color: 'text-warning',
      tone: 'amber',
      count: flashcards.length,
      total: null,
      path: platformFeatures.flashcardsPath,
    },
  ] as const;
}
