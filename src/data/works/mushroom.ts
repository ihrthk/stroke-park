import { circle, arc, line, join, M, Q } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'mushroom',
  name: '蘑菇',
  pinyin: 'mó gu',
  en: 'Mushroom',
  category: 'fruit',
  tags: ['蔬菜'],
  difficulty: 1,
  hanzi: '菇',
  desc: '一个半圆伞，下面一根短腿',
  fact: '蘑菇不长叶子也不开花，它不是植物，是一种叫真菌的生物。',
  steps: [
    { d: arc(50, 46, 32, 180, 360), tip: '画一个大半圆当蘑菇伞' },
    { d: join(M(37, 46), Q(35, 62, 31, 76), Q(50, 84, 69, 76), Q(65, 62, 63, 46)), tip: '伞下面画一根短短的蘑菇腿' },
    { d: line(18, 46, 82, 46), tip: '伞和腿之间横一条线' },
    { d: join(circle(36, 32, 2.6), circle(54, 24, 2.6), circle(66, 36, 2.6)), tip: '伞上点几个圆点', fill: true },
  ],
} satisfies Work;
