import { bulge, petal, circle, pt, join } from '../kit.ts';
import type { Work } from '../kit.ts';

// 花边：以 (50,50) 为心、半径 30 的圆，每 30° 向外鼓一个小包
const bump = (a: number) => bulge(...pt(50, 50, 30, a - 15), ...pt(50, 50, 30, a + 15), 9);
const petalAt = (a: number) => petal(50, 50, 6, 17, a, 28);

export default {
  id: 'mooncake',
  name: '月饼',
  pinyin: 'yuè bǐng',
  en: 'Mooncake',
  category: 'festival',
  tags: ['中秋'],
  difficulty: 2,
  hanzi: '月',
  desc: '花边圆饼，中间印一朵小花',
  fact: '月饼圆圆的，象征团圆，中秋节一家人要一起吃月饼、赏月。',
  steps: [
    { d: join(...[270, 240, 210, 180, 150, 120].map(bump)), tip: '从顶上开始往左画花边' },
    { d: join(...[300, 330, 0, 30, 60, 90].map(bump)), tip: '右边也画同样的花边' },
    { d: join(petalAt(120), petalAt(180), petalAt(240)), tip: '中间画左边三片花瓣' },
    { d: join(petalAt(300), petalAt(0), petalAt(60)), tip: '右边也画三片花瓣' },
    { d: circle(50, 50, 6), tip: '正中间画一个小圆当花心' },
  ],
} satisfies Work;
