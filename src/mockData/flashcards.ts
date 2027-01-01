import type { LearningTopic } from '@/mockData/learningTopics';
import type { LocalizedText } from '@/mockData/types/course';
interface Flashcard {
  topic: LearningTopic;
  question: string;
  answer: LocalizedText;
}
export const flashcards: Flashcard[] = [
  {
    topic: 'cargo',
    question: 'Which measurement runs from the keel to the waterline?',
    answer: {
      en: 'Draught. On Lira’s first profile it is 6.4 m.',
      uk: 'Осадка. У першій картці судна Lira вона становить 6,4 м.',
    },
  },
  {
    topic: 'cargo',
    question: 'What does “alongside” mean in a port report?',
    answer: {
      en: 'The vessel is next to a berth or another vessel.',
      uk: 'Судно перебуває біля причалу або поруч з іншим судном.',
    },
  },
  {
    topic: 'stability',
    question: 'Where is the balance point of two identical coins?',
    answer: { en: 'Halfway between their centres.', uk: 'Посередині між їхніми центрами.' },
  },
  {
    topic: 'stability',
    question: 'What happens to the balance point if one coin moves 4 cm to the right?',
    answer: {
      en: 'With two equal coins, the balance point moves 2 cm to the right.',
      uk: 'Якщо монети однакові, точка рівноваги зміститься на 2 см праворуч.',
    },
  },
  {
    topic: 'crew',
    question: 'Which sentence reports an observation rather than a guess?',
    answer: {
      en: '“The point moved left” describes what you saw. “The sensor failed” suggests a cause.',
      uk: '«Точка змістилася ліворуч» описує побачене. «Датчик вийшов з ладу» припускає причину.',
    },
  },
  {
    topic: 'crew',
    question: 'How can you describe a graph to a colleague who cannot see it?',
    answer: {
      en: 'Name the axes, describe the trend and give one example with units.',
      uk: 'Назвіть осі, опишіть тенденцію та наведіть один приклад з одиницями вимірювання.',
    },
  },
  {
    topic: 'navigation',
    question: 'What does the horizontal axis show in the curve lesson?',
    answer: {
      en: 'It shows the angle of heel in degrees.',
      uk: 'Вона показує кут крену в градусах.',
    },
  },
  {
    topic: 'navigation',
    question: 'Can two points on a curve have the same height?',
    answer: {
      en: 'Yes. A horizontal line can cross the curve on both sides of a peak.',
      uk: 'Так. Горизонтальна пряма може перетнути криву по обидва боки вершини.',
    },
  },
];
