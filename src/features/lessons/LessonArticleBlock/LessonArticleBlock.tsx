import { type FC } from 'react';
import type { LessonContentBlock } from '@/mockData/types/lessonContent';
import LessonHighlight from '@/features/lessons/LessonHighlight/LessonHighlight';
import LessonDiagram from '@/features/lessons/LessonDiagram/LessonDiagram';
import LessonBulletList from '@/features/lessons/LessonBulletList/LessonBulletList';
import LessonConceptCards from '@/features/lessons/LessonConceptCards/LessonConceptCards';
import LessonGlossary from '@/features/lessons/LessonGlossary/LessonGlossary';
import LessonRecap from '@/features/lessons/LessonRecap/LessonRecap';
import FormattedLessonText from '@/features/lessons/FormattedLessonText/FormattedLessonText';
interface LessonArticleBlockProps {
  block: LessonContentBlock;
}
const LessonArticleBlock: FC<LessonArticleBlockProps> = ({ block }) => {
  switch (block.type) {
    case 'heading':
      return (
        <h2 className="lesson-section-title font-heading text-[15px] leading-snug font-semibold text-(color:--course-block-title) uppercase sm:text-base">
          {block.text}
        </h2>
      );
    case 'paragraph':
      return (
        <p>
          <FormattedLessonText text={block.text} />
        </p>
      );
    case 'bullets':
      return <LessonBulletList bulletPoints={block.items} />;
    case 'figure':
      return (
        <LessonDiagram
          caption={<FormattedLessonText text={block.caption} />}
          animation={block.animation}
        >
          <div>{block.svg}</div>
        </LessonDiagram>
      );
    case 'callout':
      return (
        <LessonHighlight variant={block.variant} title={block.title}>
          <FormattedLessonText text={block.text} />
        </LessonHighlight>
      );
    case 'glossary':
      return <LessonGlossary rows={block.rows} />;
    case 'cards':
      return <LessonConceptCards conceptCards={block.items} />;
    case 'recap':
      return <LessonRecap title={block.title} questions={block.items} />;
  }
};
export default LessonArticleBlock;
