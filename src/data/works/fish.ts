import { ellipse, circle, wave, join, M, L } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'fish',
  name: '小鱼',
  pinyin: 'xiǎo yú',
  en: 'Fish',
  category: 'animals',
  tags: ['海洋'],
  difficulty: 1,
  hanzi: '鱼',
  desc: '一个椭圆加一个三角尾巴',
  fact: '鱼睡觉的时候不闭眼睛，因为它们没有眼皮。',
  steps: [
    { d: ellipse(44, 52, 26, 18), tip: '画一个椭圆当鱼的身体' },
    { d: 'M66 42.4 L86 30 L86 74 L66 61.6', tip: '右边接一个三角尾巴' },
    { d: circle(31, 48, 2), tip: '点上眼睛', fill: true },
    { d: join(circle(12, 37, 2.2), circle(8, 27, 1.6)), tip: '鱼嘴前面吐两个小泡泡' },
    { d: wave(14, 86, 72, 3, 3), tip: '下面画一条水波' },
  ],
} satisfies Work;
