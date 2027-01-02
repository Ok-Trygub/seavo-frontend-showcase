import type { ReactElement } from 'react';

import type { Locale } from '@/locales/config';
import { findLessonWithBlock } from '@/mockData/courseDetail';
import * as diagrams from '@/mockData/lessons/diagrams';
import type { LessonContent, LessonContentBlock } from '@/mockData/types/lessonContent';
type DiagramName =
  | 'shipTonnageSvg'
  | 'hoggingAndSaggingSvg'
  | 'loadingCentreOfGravityShiftSvg'
  | 'animatedRightingArmCurveSvg';
export function createLessonContent(locale: Locale, diagrams: Record<DiagramName, ReactElement>) {
  const text = (uk: string, en: string) => (locale === 'uk' ? uk : en);
  const paragraph = (uk: string, en: string): LessonContentBlock => ({
    type: 'paragraph',
    text: text(uk, en),
  });
  const heading = (sectionNumber: string, uk: string, en: string): LessonContentBlock => ({
    type: 'heading',
    sectionNumber,
    text: text(uk, en),
  });
  const content: Partial<Record<string, LessonContent>> = {};
  function addLesson(
    id: string,
    readingMinutes: number,
    lead: string,
    blocks: LessonContentBlock[],
  ) {
    const entry = findLessonWithBlock(id);
    if (!entry || entry.lesson.status === 'locked')
      throw new Error(`Unavailable demo lesson: ${id}`);
    content[id] = {
      eyebrow: entry.block.title[locale],
      lessonLabel: text('Урок ', 'Lesson ') + String(entry.lesson.number).padStart(2, '0'),
      title: entry.lesson.title[locale],
      readingMinutes,
      lead,
      blocks,
    };
  }
  addLesson(
    'ship-measurements',
    3,
    text(
      'У порту на вас чекає судно Lira. Диспетчер надіслав три числа без пояснень. За яким із них ви намалюєте ватерлінію?',
      'Lira is due in port. The dispatcher has sent three numbers without a note. Which one helps you draw the waterline?',
    ),
    [
      heading('01', 'Три рядки з картки Lira', 'Three lines from Lira’s profile'),
      {
        type: 'bullets',
        items: [
          text('Довжина судна — 128 м.', 'Length overall — 128 m.'),
          text('Осадка на міделі — 6,4 м.', 'Draught amidships — 6.4 m.'),
          text('Дедвейт — 12 500 т.', 'Deadweight — 12,500 t.'),
        ],
      },
      paragraph(
        'Спершу подивіться на одиниці. Тонни описують масу. Для ескізу потрібні метри, але у картці два таких числа. Підказку дає напрямок вимірювання.',
        'Start with the units. Tonnes describe mass. Your sketch needs metres, but two entries use metres. The direction of measurement settles it.',
      ),
      heading('02', 'Проведіть лінію води', 'Draw the waterline'),
      paragraph(
        'Намалюйте корпус збоку. Довжину відкладіть уздовж нього. Тепер у середині корпусу відміряйте від кіля вгору 6,4 м у масштабі рисунка. Через позначку проходить поверхня води. Для цього ескізу уявімо, що судно стоїть рівно.',
        'Sketch the hull from the side. Mark the length along it. Halfway along the hull, measure 6.4 m upwards from the keel at your drawing scale. The water surface passes through that mark. Assume an even keel for this sketch.',
      ),
      {
        type: 'figure',
        svg: diagrams.shipTonnageSvg,
        animation: 'interactive',
        caption: text(
          'Порівняйте Draft і Freeboard. Обидві відстані відкладено від ватерлінії, одну вниз до кіля, іншу вгору до палуби надводного борту.',
          'Compare Draft and Freeboard. From the waterline one distance runs down to the keel, the other up to the freeboard deck.',
        ),
      },
      heading('03', 'Нова картка після розвантаження', 'An updated profile after unloading'),
      paragraph(
        'Увечері осадка на міделі становить 5,9 м. На скільки пересунути лінію на тому самому рисунку? Спочатку назвіть напрямок, потім перевірте різницю.',
        'By evening the draught amidships is 5.9 m. How far should the line move on the same drawing? Pick a direction before calculating the difference.',
      ),
      {
        type: 'callout',
        variant: 'key',
        title: text('На пів метра вниз', 'Half a metre down'),
        text: text(
          'На рисунку корпус нерухомий. Відстань від кіля до поверхні води зменшилась на 0,5 м. З причалу ви побачили б, як корпус піднявся відносно води.',
          'The hull stays fixed on paper. The keel-to-water distance fell by 0.5 m. From the quay you would see the hull rise relative to the water.',
        ),
      },
      {
        type: 'glossary',
        rows: [
          {
            term: 'Draft / Draught',
            definition: text(
              'Осадка. Два варіанти написання одного терміна.',
              'Two spellings for the vertical distance from the keel to the waterline.',
            ),
          },
          {
            term: 'DWT',
            definition: text(
              'Дедвейт. Враховує також пальне, воду й запаси.',
              'Deadweight includes fuel, water and stores as well as cargo.',
            ),
          },
        ],
      },
      {
        type: 'recap',
        title: text('Перевірте себе', 'Self-check questions'),
        items: [
          {
            question: text(
              'Що слід перевірити перед порівнянням розмірів?',
              'What should you check before comparing dimensions?',
            ),
            answer: text('Знайдіть одиниці вимірювання.', 'Identify the units.'),
          },
          {
            question: text(
              'Як визначити, звідки та куди ведеться вимірювання?',
              'What defines the orientation of a measurement?',
            ),
            answer: text(
              'Визначте напрямок і початкову точку вимірювання.',
              'Identify the direction and starting point.',
            ),
          },
          {
            question: text(
              'Що потрібно уточнити щодо осадки?',
              'What should you check about the draught reading?',
            ),
            answer: text(
              'Уточніть, на який момент наведено осадку.',
              'Check when the draught was recorded.',
            ),
          },
        ],
      },
    ],
  );
  addLesson(
    'alongside',
    1,
    text(
      'Три фото з причалу потрапили в альбом у довільному порядку. Відновіть день Lira за підписами.',
      'Three photos from the quay landed in the album out of order. Reconstruct Lira’s day from the captions.',
    ),
    [
      {
        type: 'cards',
        items: [
          {
            icon: 'box',
            title: text('14:20 · Склад', '14:20 · Warehouse'),
            text: text('Останній ящик зняли з судна.', 'The last crate came off the ship.'),
          },
          {
            icon: 'droplets',
            title: text('08:15 · Причал', '08:15 · Quay'),
            text: text(
              'На борту видно слід від ранкової води.',
              'A water mark is visible on the hull.',
            ),
          },
          {
            icon: 'filter',
            title: text('16:05 · Офіс', '16:05 · Office'),
            text: text('У картці оновили осадку.', 'The vessel profile shows a new draught.'),
          },
        ],
      },
      paragraph(
        'Від ранкового фото до оновлення картки минуло 7 годин 50 хвилин. Чи можна назвати цей час тривалістю розвантаження? Ні. Ми знаємо, коли зняли останній ящик, але час початку роботи на фото відсутній.',
        'The profile changed 7 hours and 50 minutes after the morning photo. Was that the unloading time? We know when the last crate came off, but none of the photos shows when unloading began.',
      ),
    ],
  );
  addLesson(
    'a-hull-in-motion',
    1,
    text(
      'Уявіть довгу гнучку лінійку на трьох пальцях. Що станеться, якщо підняти середній палець?',
      'Balance a flexible ruler across three fingers. What happens when you raise the middle finger?',
    ),
    [
      paragraph(
        'Середина лінійки підніметься відносно країв. Простежте за серединою судна, коли під нею проходить гребінь хвилі. Потім переведіть погляд на обидва кінці корпусу.',
        'The middle rises relative to the ends. Watch the middle of the ship as a crest passes underneath. Then look at both ends of the hull.',
      ),
      {
        type: 'figure',
        svg: diagrams.hoggingAndSaggingSvg,
        animation: 'automatic',
        caption: text(
          'Умовний вигин перебільшено. Порівнюйте середину з кінцями корпусу.',
          'Bending is exaggerated. Compare the middle with the ends of the hull.',
        ),
      },
      {
        type: 'glossary',
        rows: [
          {
            term: 'Hogging',
            definition: text(
              'Середина вигнута вгору відносно кінців.',
              'The middle bends upwards relative to the ends.',
            ),
          },
          {
            term: 'Sagging',
            definition: text(
              'Середина прогнута вниз відносно кінців.',
              'The middle bends downwards relative to the ends.',
            ),
          },
        ],
      },
    ],
  );
  addLesson(
    'a-changing-balance',
    3,
    text(
      'Дві однакові монети лежать на паперовій смужці. Пересуньте одну з них і спробуйте вгадати, де тепер рівновага.',
      'Two identical coins rest on a strip of paper. Slide one coin and predict where the balance point will be.',
    ),
    [
      heading('01', 'Дослід із двома монетами', 'The two-coin experiment'),
      paragraph(
        'Позначте на смужці шкалу від 0 до 10 см. Покладіть центри монет на 2 і 8 см. Уявімо, що папір нічого не важить. Обидві монети однаково віддалені від позначки 5 см. Саме тут розташований спільний центр ваги.',
        'Mark a strip from 0 to 10 cm. Centre the coins at 2 and 8 cm. Assume the paper weighs nothing. Both coins are equally far from the 5 cm mark. That is their combined centre of gravity.',
      ),
      paragraph(
        'Пересуньте праву монету з 8 на 10 см. Нова середина між 2 і 10 дорівнює 6. Монета подолала 2 см, а спільний центр ваги пересунувся на 1 см.',
        'Move the right coin from 8 to 10 cm. The midpoint between 2 and 10 is 6. The coin travelled 2 cm while the combined centre of gravity moved 1 cm.',
      ),
      {
        type: 'callout',
        variant: 'trap',
        title: text('Чому саме половина?', 'Why exactly half?'),
        text: text(
          'Монети мають однакову масу. Якщо замінити праву монету важчою, точка рівноваги буде ближче до неї.',
          'The coins have equal mass. Replace the right coin with a heavier one and the balance point will lie closer to it.',
        ),
      },
      heading('02', 'Зі смужки на борт', 'From paper to ship'),
      paragraph(
        'На схемі літера G позначає центр ваги всього судна разом із вантажем. Знайдіть її до початку досліду. Уявіть, що ящик перемістили праворуч на тій самій висоті. Де очікуєте побачити нову точку G′?',
        'G marks the centre of gravity of the ship and everything aboard. Locate it first. Imagine sliding a crate to the right at the same height. Where would you expect the new point G′?',
      ),
      {
        type: 'figure',
        svg: diagrams.loadingCentreOfGravityShiftSvg,
        animation: 'interactive',
        caption: text(
          'Наведіть або натисніть на Shift weight to one side. Точка G′ зміщується в бік переміщення вантажу. Порівняйте з Load high, де G′ опиняється вище.',
          'Hover over or tap Shift weight to one side. G′ moves towards the shifted load. Compare Load high, where G′ appears higher.',
        ),
      },
      heading('03', 'Що змінюється, коли маса зникає?', 'What happens when mass leaves?'),
      paragraph(
        'Поверніть монети на 2 і 8 см. Приберіть ліву. Тепер уся маса зосереджена на позначці 8 см. На схемі знайдіть Burn fuel from a low tank. Коли частину маси внизу прибирають, центр ваги решти піднімається.',
        'Return the coins to 2 and 8 cm. Remove the left coin. All the remaining mass is at 8 cm. Find Burn fuel from a low tank in the diagram. Removing mass below the centre raises the centre of gravity of what remains.',
      ),
      {
        type: 'recap',
        title: text('Перевірте себе', 'Self-check questions'),
        items: [
          {
            question: text(
              'Куди зміститься центр ваги після додавання маси?',
              'Which way does the centre of gravity move when mass is added?',
            ),
            answer: text(
              'Додали масу — до місця додавання.',
              'Add mass and the centre moves towards it.',
            ),
          },
          {
            question: text(
              'Як зміститься центр ваги при переміщенні маси?',
              'Which way does the centre of gravity move when mass shifts?',
            ),
            answer: text(
              'Пересунули масу — у той самий бік.',
              'Shift mass and the centre moves in the same direction.',
            ),
          },
          {
            question: text(
              'Що відбувається з центром ваги при знятті маси?',
              'What happens to the centre of gravity when mass is removed?',
            ),
            answer: text(
              'Прибрали масу — від місця вилучення.',
              'Remove mass and the centre moves away from its former position.',
            ),
          },
        ],
      },
    ],
  );
  addLesson(
    'reading-a-moving-graph',
    1,
    text(
      'Чи завжди більшому куту відповідає вища точка графіка?',
      'Does a larger angle always give a higher point on the graph?',
    ),
    [
      paragraph(
        'По горизонталі відкладено кут крену в градусах. По вертикалі — відновлювальне плече GZ у метрах. Знайдіть вершину кривої. Простежте за точкою спочатку ліворуч від вершини, а потім праворуч.',
        'The horizontal axis shows heel in degrees. The vertical axis shows the righting arm GZ in metres. Find the peak. Follow the point first to the left of the peak, then to the right.',
      ),
      {
        type: 'figure',
        svg: diagrams.animatedRightingArmCurveSvg,
        animation: 'automatic',
        caption: text(
          'На спадній ділянці цієї кривої зі збільшенням кута значення GZ зменшується.',
          'On the descending part of this curve, GZ falls as the angle increases.',
        ),
      },
      paragraph(
        'Уявіть горизонтальну лінію трохи нижче вершини. Вона перетинає криву двічі. Одне значення GZ тут відповідає двом різним кутам.',
        'Imagine a horizontal line just below the peak. It crosses the curve twice. Here the same GZ value occurs at two different angles.',
      ),
    ],
  );
  addLesson(
    'one-minute-report',
    1,
    text(
      'Ваш колега не бачить екрана. Як пояснити йому рух точки трьома реченнями?',
      'Your colleague cannot see the screen. How would you describe the moving point in three sentences?',
    ),
    [
      {
        type: 'bullets',
        items: [
          text('Назвіть об’єкт спостереження.', 'Name what you observed.'),
          text('Укажіть, що змінювалось.', 'Describe what changed.'),
          text('Наведіть одну помітну деталь.', 'Give one specific detail.'),
        ],
      },
      {
        type: 'callout',
        variant: 'tip',
        title: text('Приклад повідомлення', 'Sample report'),
        text: text(
          'Я стежила за точкою на кривій GZ. Зі збільшенням кута вона спочатку піднімалася, потім опускалася. Найвище положення було між початком і кінцем кривої.',
          'I followed the point on the GZ curve. As the angle increased, the point rose and then fell. Its highest position was between the two ends of the curve.',
        ),
      },
    ],
  );
  return content;
}
export function getLessonContent(locale: Locale, lessonId: string) {
  return createLessonContent(locale, diagrams)[lessonId];
}
