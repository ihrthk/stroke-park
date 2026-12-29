import { circle, arc, petal, join, M, C, Q } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'apple',
  name: '苹果',
  pinyin: 'píng guǒ',
  en: 'Apple',
  category: 'fruit',
  tags: ['水果'],
  difficulty: 1,
  hanzi: '果',
  desc: '上边有个小窝的圆，加一片叶子',
  fact: '苹果会浮在水面上，因为它身体里约有四分之一是空气。',
  steps: [
    { d: join(M(50, 32), C(42, 20, 16, 24, 16, 50), C(16, 70, 34, 86, 50, 84), C(66, 86, 84, 70, 84, 50), C(84, 24, 58, 20, 50, 32), 'Z'), tip: '画一个头顶凹一点的圆当苹果' },
    { d: join(M(50, 32), Q(47, 26, 48, 17)), tip: '头顶的小窝里竖一根果柄' },
    { d: petal(48, 22, 0, 20, 345, 22), tip: '果柄旁边斜着画一片叶子' },
    { d: join(circle(40, 50, 1.8), circle(60, 50, 1.8)), tip: '点上两只眼睛', fill: true },
    { d: arc(50, 54, 9, 25, 155), tip: '画一个弯弯的笑脸' },
  ],
} satisfies Work;
