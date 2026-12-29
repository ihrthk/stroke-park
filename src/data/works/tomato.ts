import { circle, arc, petal, join, M, L } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'tomato',
  name: '西红柿',
  pinyin: 'xī hóng shì',
  en: 'Tomato',
  category: 'fruit',
  tags: ['蔬菜'],
  difficulty: 1,
  hanzi: '柿',
  desc: '一个大圆，头顶几片小叶',
  fact: '西红柿既是蔬菜也是水果，它的维生素 C 很多，生吃也很营养。',
  steps: [
    { d: circle(50, 56, 29), tip: '画一个大圆当西红柿' },
    { d: join(petal(50, 27, 0, 13, 150, 18), petal(50, 27, 0, 13, 105, 18), petal(50, 27, 0, 13, 30, 18), petal(50, 27, 0, 13, 75, 18)), tip: '头顶画四片朝下的小叶子' },
    { d: join(M(50, 27), L(50, 14)), tip: '叶子中间竖一根小柄' },
    { d: join(circle(41, 54, 1.8), circle(59, 54, 1.8)), tip: '点上两只眼睛', fill: true },
    { d: arc(50, 58, 8, 25, 155), tip: '画一个弯弯的笑脸' },
  ],
} satisfies Work;
