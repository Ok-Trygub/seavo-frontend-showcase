import { localized } from '@/mockData/courseDetail';
import type { LocalizedText } from '@/mockData/types/course';
export interface ReferenceEntry {
  symbol: string;
  name: LocalizedText;
  description: LocalizedText;
  example: LocalizedText;
  lessonId: string;
  unit?: LocalizedText;
}
export const maritimeTerms: ReferenceEntry[] = [
  {
    symbol: 'LOA',
    name: localized('Найбільша довжина', 'Length overall'),
    description: localized(
      'Довжина від крайньої носової до крайньої кормової точки судна.',
      'The distance between the forwardmost and aftermost points of a vessel.',
    ),
    example: localized('Довжина Lira становить 128 м.', 'Lira measures 128 m overall.'),
    lessonId: 'ship-measurements',
  },
  {
    symbol: 'T',
    name: localized('Осадка', 'Draught'),
    description: localized(
      'Відстань по вертикалі від кіля до ватерлінії.',
      'Vertical distance from the keel to the waterline.',
    ),
    example: localized(
      'На початку дня осадка Lira становила 6,4 м.',
      'Lira started the day with a draught of 6.4 m.',
    ),
    lessonId: 'ship-measurements',
  },
  {
    symbol: 'G',
    name: localized('Центр ваги', 'Centre of gravity'),
    description: localized(
      'Точка прикладання сумарної сили тяжіння.',
      'The point through which the total weight acts.',
    ),
    example: localized(
      'Для двох однакових монет G лежить посередині між їхніми центрами.',
      'For two identical coins, G is midway between their centres.',
    ),
    lessonId: 'a-changing-balance',
  },
  {
    symbol: 'GZ',
    name: localized('Відновлювальне плече', 'Righting arm'),
    description: localized(
      'Величина, яку зчитуємо з вертикальної осі графіка в уроці.',
      'The quantity plotted on the vertical axis of the lesson’s stability curve.',
    ),
    example: localized(
      'Проведіть горизонтальну лінію під вершиною кривої й знайдіть два кути з однаковим GZ.',
      'Draw a horizontal line below the peak to find two angles with the same GZ.',
    ),
    lessonId: 'reading-a-moving-graph',
  },
];
export const maritimeFormulas: ReferenceEntry[] = [
  {
    symbol: 'ΔT = T₂ − T₁',
    name: localized('Зміна осадки', 'Change in draught'),
    description: localized(
      'Від кінцевої осадки відніміть початкову.',
      'Subtract the initial draught from the final reading.',
    ),
    example: localized(
      '5,9 − 6,4 = −0,5 м. Осадка зменшилася.',
      '5.9 − 6.4 = −0.5 m. The draught decreased.',
    ),
    unit: localized('м', 'm'),
    lessonId: 'ship-measurements',
  },
  {
    symbol: 'x = (a + b) / 2',
    name: localized('Точка рівноваги', 'Balance point'),
    description: localized(
      'Для двох однакових мас на одній осі знайдіть середнє їхніх координат.',
      'For two equal masses on a line, take the mean of their positions.',
    ),
    example: localized(
      'Для монет на позначках 2 і 8 см точка рівноваги лежить на 5 см.',
      'Coins at 2 cm and 8 cm balance at 5 cm.',
    ),
    unit: localized('см', 'cm'),
    lessonId: 'a-changing-balance',
  },
];
