import { poly, roundRect, circle, star, join } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'christmas-tree',
  name: '圣诞树',
  pinyin: 'shèng dàn shù',
  en: 'Christmas Tree',
  category: 'festival',
  tags: ['圣诞'],
  difficulty: 2,
  hanzi: '树',
  desc: '三层绿三角，顶上一颗星',
  fact: '圣诞树一般用松树或杉树来做，因为它们到了冬天也是绿绿的。',
  steps: [
    { d: poly([30, 42, 50, 18, 70, 42]), tip: '先画一个小三角当树尖' },
    { d: poly([22, 62, 50, 34, 78, 62]), tip: '下面接一个中三角' },
    { d: poly([14, 82, 50, 52, 86, 82]), tip: '再接一个最大的三角' },
    { d: roundRect(43, 82, 14, 10, 2), tip: '底下画一个小长方形当树干' },
    { d: star(50, 12, 6), tip: '树尖上画一颗星星' },
    { d: join(circle(44, 34, 1.8), circle(32, 56, 1.8), circle(66, 56, 1.8), circle(24, 76, 1.8), circle(70, 74, 1.8)), tip: '树上点几颗小彩球', fill: true },
  ],
} satisfies Work;
