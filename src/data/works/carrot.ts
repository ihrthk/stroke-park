import { petal, join, M, C, Q } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'carrot',
  name: '胡萝卜',
  pinyin: 'hú luó bo',
  en: 'Carrot',
  category: 'fruit',
  tags: ['蔬菜'],
  difficulty: 1,
  hanzi: '萝',
  desc: '一个上宽下尖的长三角，顶着叶子',
  fact: '最早的胡萝卜是紫色的，橙色的胡萝卜是后来人们培育出来的。',
  steps: [
    {
      d: join(M(30, 32), Q(50, 24, 70, 32), C(68, 52, 60, 70, 50, 82), C(40, 70, 32, 52, 30, 32), 'Z'),
      tip: '画一个上宽下尖的三角形当萝卜',
    },
    { d: join(petal(50, 28, 0, 18, 270, 12), petal(50, 28, 0, 17, 250, 12), petal(50, 28, 0, 17, 290, 12)), tip: '顶上画三片小叶子' },
    { d: join(M(41, 48), Q(50, 51, 59, 48)), tip: '身上画一条短横线' },
    { d: join(M(44, 62), Q(50, 64, 56, 62)), tip: '下面再画一条短一点儿的' },
  ],
} satisfies Work;
