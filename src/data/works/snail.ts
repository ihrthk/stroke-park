import { circle, earc, join } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'snail',
  name: '蜗牛',
  pinyin: 'wō niú',
  en: 'Snail',
  category: 'animals',
  tags: ['花园'],
  difficulty: 1,
  hanzi: '牛',
  desc: '背着旋涡小房子，慢慢爬',
  fact: '蜗牛的壳就是它的房子，走到哪儿背到哪儿。',
  steps: [
    { d: 'M14 82 Q14 66 28 66 H76 Q88 66 88 82 Z', tip: '画一条长长的身子，右边圆头' },
    { d: circle(56, 44, 22), tip: '背上画一个大圆当壳' },
    { d: join(earc(56, 44, 14, 14, 270, 450), earc(56, 51, 7, 7, 90, 300)), tip: '壳里画一个旋涡' },
    { d: join('M74 66 V52', 'M82 67.4 V53'), tip: '头顶尖尖地竖起两根触角' },
    { d: join(circle(74, 50, 2.2), circle(82, 51, 2.2)), tip: '触角顶上点两个小眼睛', fill: true },
  ],
} satisfies Work;
