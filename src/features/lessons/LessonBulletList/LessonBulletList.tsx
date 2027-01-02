import { type FC } from 'react';

import FormattedLessonText from '@/features/lessons/FormattedLessonText/FormattedLessonText';
interface LessonBulletListProps {
  bulletPoints: string[];
}
const LessonBulletList: FC<LessonBulletListProps> = ({ bulletPoints }) => (
  <ul className="flex flex-col gap-2.5">
    {bulletPoints.map((bulletText) => (
      <li key={bulletText} className="flex gap-2.5">
        <span className="lesson-bullet mt-[calc(0.5lh-3px)] size-[6px] shrink-0 rounded-full bg-(image:--lesson-bullet)" />
        <span>
          <FormattedLessonText text={bulletText} />
        </span>
      </li>
    ))}
  </ul>
);
export default LessonBulletList;
