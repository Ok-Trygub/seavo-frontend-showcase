import { FC } from 'react';
import LessonBulletList from '@/features/lessons/LessonBulletList/LessonBulletList';
interface LessonRecapProps {
  title: string;
  keyPoints: string[];
}
const LessonRecap: FC<LessonRecapProps> = ({ title, keyPoints }) => (
  <div className="mt-6 rounded-2xl border border-(--lesson-inner-card-border) bg-(--lesson-inner-card-background) p-5">
    <h2 className="font-heading text-lg font-medium text-(--lesson-heading)">{title}</h2>
    <div className="mt-3">
      <LessonBulletList bulletPoints={keyPoints} />
    </div>
  </div>
);
export default LessonRecap;
