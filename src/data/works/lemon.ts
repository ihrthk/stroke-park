import { circle, arc, petal, join, M, Q } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'lemon',
  name: '柠檬',
  pinyin: 'níng méng',
  en: 'Lemon',
  category: 'fruit',
  tags: ['水果'],
  difficulty: 1,
  hanzi: '柠',
  desc: '两头鼓小包的椭圆，顶上一片叶',
  fact: '柠檬特别酸，是因为它含有很多柠檬酸，成熟的柠檬酸味反而会轻一点。',
  steps: [
    {
      d: join(
        M(14, 51), Q(15, 42, 24, 38), Q(34, 24, 50, 24), Q(66, 24, 76, 38), Q(85, 42, 86, 51),
        Q(85, 60, 76, 64), Q(66, 78, 50, 78), Q(34, 78, 24, 64), Q(15, 60, 14, 51), 'Z',
      ),
      tip: '画一个两头带小包的椭圆当柠檬',
    },
    { d: petal(58, 25, 0, 17, 325, 20), tip: '顶上斜着画一片叶子' },
    { d: join(circle(42, 48, 1.8), circle(58, 48, 1.8)), tip: '点上两只眼睛', fill: true },
    { d: arc(50, 52, 7, 25, 155), tip: '画一个弯弯的笑脸' },
  ],
} satisfies Work;
