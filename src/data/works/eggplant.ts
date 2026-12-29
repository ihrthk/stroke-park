import { circle, arc, petal, join, M, C, L } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'eggplant',
  name: '茄子',
  pinyin: 'qié zi',
  en: 'Eggplant',
  category: 'fruit',
  tags: ['蔬菜'],
  difficulty: 2,
  hanzi: '茄',
  desc: '上窄下胖，戴一顶绿色小帽',
  fact: '茄子切开放一会儿会变黑，是因为果肉遇到了空气被氧化了。',
  steps: [
    {
      d: join(M(50, 28), C(40, 28, 32, 38, 31, 52), C(30, 68, 36, 84, 50, 84), C(64, 84, 70, 68, 69, 52), C(68, 38, 60, 28, 50, 28), 'Z'),
      tip: '画一个上窄下胖的圆当茄子',
    },
    { d: join(petal(50, 25, 0, 15, 150, 14), petal(50, 25, 0, 14, 110, 14)), tip: '左边画两片帽子上的小叶' },
    { d: join(petal(50, 25, 0, 15, 30, 14), petal(50, 25, 0, 14, 70, 14)), tip: '右边也画两片小叶' },
    { d: join(M(50, 25), L(50, 11)), tip: '帽子中间竖一根小柄' },
    { d: join(circle(43, 62, 1.8), circle(57, 62, 1.8)), tip: '点上两只眼睛', fill: true },
    { d: arc(50, 66, 6, 25, 155), tip: '画一个弯弯的笑脸' },
  ],
} satisfies Work;
