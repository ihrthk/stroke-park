import { ellipse, circle, arc, petal, join } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'pineapple',
  name: '菠萝',
  pinyin: 'bō luó',
  en: 'Pineapple',
  category: 'fruit',
  tags: ['水果'],
  difficulty: 3,
  hanzi: '萝',
  desc: '椭圆身体，头顶一撮尖叶子',
  fact: '菠萝身上一格一格的小凸起，是很多小果子长在一起变成的。',
  steps: [
    { d: ellipse(50, 64, 22, 24), tip: '画一个竖着的椭圆当菠萝' },
    { d: petal(50, 42, 0, 28, 270, 13), tip: '头顶正中间画一片长叶子' },
    { d: join(petal(50, 42, 0, 26, 245, 13), petal(50, 42, 0, 22, 215, 13)), tip: '左边再画两片叶子' },
    { d: join(petal(50, 42, 0, 26, 295, 13), petal(50, 42, 0, 22, 325, 13)), tip: '右边也画两片叶子' },
    { d: join(circle(36, 50, 1.3), circle(50, 48, 1.3), circle(64, 50, 1.3)), tip: '身上点三个小点', fill: true },
    { d: join(circle(35, 74, 1.3), circle(50, 80, 1.3), circle(65, 74, 1.3)), tip: '下面再点三个小点', fill: true },
    { d: join(circle(42, 62, 1.8), circle(58, 62, 1.8)), tip: '点上两只眼睛', fill: true },
    { d: arc(50, 66, 6, 25, 155), tip: '画一个弯弯的笑脸' },
  ],
} satisfies Work;
