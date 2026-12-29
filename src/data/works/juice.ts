import { line, arc, circle, join } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'juice',
  name: '一杯果汁',
  pinyin: 'yī bēi guǒ zhī',
  en: 'Juice',
  category: 'food',
  tags: ['饮料'],
  difficulty: 2,
  hanzi: '汁',
  desc: '上宽下窄的杯子，插着一根吸管',
  fact: '果汁里有维生素，但含糖也不少，不能代替白开水。',
  steps: [
    { d: 'M24 26 L32 84 H68 L76 26', tip: '画一个上宽下窄的杯子' },
    { d: 'M26.5 44 H73.5', tip: '画一条横线当果汁面' },
    { d: join(line(58, 46, 72, 6), line(62, 46, 76, 6)), tip: '插一根斜斜的吸管' },
    { d: join(circle(42, 58, 1.8), circle(58, 58, 1.8)), tip: '在果汁里点两只眼睛', fill: true },
    { d: arc(50, 61, 6, 20, 160), tip: '画一个弯弯的笑' },
    { d: join(circle(44, 74, 2), circle(56, 77, 1.6)), tip: '下面画两个小泡泡' },
  ],
} satisfies Work;
