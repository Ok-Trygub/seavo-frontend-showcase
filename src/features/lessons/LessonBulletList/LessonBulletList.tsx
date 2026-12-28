import { FC } from 'react';
import FormattedLessonText from '@/features/lessons/FormattedLessonText/FormattedLessonText';
interface LessonBulletListProps {
  bulletPoints: string[];
}
const LessonBulletList: FC<LessonBulletListProps> = ({ bulletPoints }) => (
  <ul className="flex flex-col gap-2.5">
    {bulletPoints.map((bulletText) => (
      <li key={bulletText} className="flex gap-3">
        <span className="mt-2 size-1.5 shrink-0 rounded-sm bg-(image:--lesson-bullet)" />
        <span>
          <FormattedLessonText text={bulletText} />
        </span>
      </li>
    ))}
  </ul>
);
export default LessonBulletList;
