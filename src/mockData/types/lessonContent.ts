import type { ReactElement } from 'react';
export type LessonHighlightVariant = 'tip' | 'trap' | 'key';
export type ConceptCardIcon = 'filter' | 'box' | 'droplets';
export type GlossaryRow = {
  term: string;
  def: string;
};
export type ConceptCard = {
  icon: ConceptCardIcon;
  title: string;
  text: string;
};
export type LessonContentBlock =
  | {
      type: 'heading';
      num: string;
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
      hoverAnimated?: boolean;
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
      items: string[];
    };
export type LessonContent = {
  eyebrow: string;
  lessonLabel: string;
  title: string;
  lead: string;
  readingMinutes: number;
  blocks: LessonContentBlock[];
};
