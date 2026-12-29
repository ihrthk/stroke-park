import { circle, arc, join, M, C, L, Q } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'pumpkin',
  name: '南瓜',
  pinyin: 'nán guā',
  en: 'Pumpkin',
  category: 'fruit',
  tags: ['蔬菜'],
  difficulty: 2,
  hanzi: '瓜',
  desc: '扁扁的大圆，一瓣一瓣的',
  fact: '南瓜花也能吃，把花瓣裹上面糊油炸，是很多地方的家常菜。',
  steps: [
    {
      d: join(M(50, 34), C(36, 30, 14, 36, 14, 58), C(14, 80, 36, 86, 50, 82), C(64, 86, 86, 80, 86, 58), C(86, 36, 64, 30, 50, 34), 'Z'),
      tip: '画一个扁扁的圆当南瓜',
    },
    { d: join(M(34, 34), C(26, 46, 26, 70, 34, 82)), tip: '左边画一条弯线当一瓣' },
    { d: join(M(66, 34), C(74, 46, 74, 70, 66, 82)), tip: '右边也画一条弯线' },
    { d: join(M(45, 33), L(43, 18), Q(50, 16, 56, 18), L(55, 33)), tip: '头顶竖一个小把' },
    { d: join(circle(42, 54, 1.8), circle(58, 54, 1.8)), tip: '点上两只眼睛', fill: true },
    { d: arc(50, 58, 8, 25, 155), tip: '画一个弯弯的笑脸' },
  ],
} satisfies Work;
