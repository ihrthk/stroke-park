import { circle, petal, join, M, Q } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'flower',
  name: '小花',
  pinyin: 'xiǎo huā',
  en: 'Flower',
  category: 'nature',
  tags: ['植物'],
  difficulty: 1,
  hanzi: '花',
  desc: '一个圆心，六片花瓣',
  fact: '花瓣的颜色和香味，是为了请小蜜蜂、小蝴蝶来帮忙传花粉。',
  steps: [
    { d: circle(50, 38, 9), tip: '画一个小圆当花心' },
    { d: join(petal(50, 38, 9, 27, 180), petal(50, 38, 9, 27, 240), petal(50, 38, 9, 27, 120)), tip: '围着花心画左边三片花瓣' },
    { d: join(petal(50, 38, 9, 27, 0), petal(50, 38, 9, 27, 60), petal(50, 38, 9, 27, 300)), tip: '右边也画三片花瓣' },
    { d: 'M50 47 Q51.5 68 50 88', tip: '花心下面画一根弯弯的茎' },
    { d: join('M50 72 Q40 62 30 70 Q40 79 50 72', 'M50 63 Q60 53 70 61 Q60 70 50 63'), tip: '茎的两边各画一片叶子' },
  ],
} satisfies Work;
