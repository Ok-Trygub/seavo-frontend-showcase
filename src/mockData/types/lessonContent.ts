import type { ReactElement } from 'react';
export type LessonHighlightVariant = 'tip' | 'trap' | 'key';
export type ConceptCardIcon = 'filter' | 'box' | 'droplets';
export type GlossaryRow = {
  term: string;
  definition: string;
};
export type ConceptCard = {
  icon: ConceptCardIcon;
  title: string;
  text: string;
};
export type SelfCheckQuestion = {
  question: string;
  answer: string;
};
export type DiagramAnimation = 'interactive' | 'automatic';
export type LessonContentBlock =
  | {
      type: 'heading';
      sectionNumber: string;
      text: string;
    }
  | {
      type: 'paragraph';
      text: string;
    }
  | {
      type: 'bullets';
      items: string[];
    }
  | {
      type: 'figure';
      svg: ReactElement;
      caption: string;
      animation?: DiagramAnimation;
    }
  | {
      type: 'callout';
      variant: LessonHighlightVariant;
      title: string;
      text: string;
    }
  | {
      type: 'glossary';
      rows: GlossaryRow[];
    }
  | {
      type: 'cards';
      items: ConceptCard[];
    }
  | {
      type: 'recap';
      title: string;
      items: SelfCheckQuestion[];
    };
export type LessonContent = {
  eyebrow: string;
  lessonLabel: string;
  title: string;
  lead: string;
  readingMinutes: number;
  blocks: LessonContentBlock[];
};
