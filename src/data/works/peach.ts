import { circle, arc, petal, join, M, C, Q, L } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'peach',
  name: '桃子',
  pinyin: 'táo zi',
  en: 'Peach',
  category: 'fruit',
  tags: ['水果'],
  difficulty: 2,
  hanzi: '桃',
  desc: '头顶有个小窝，底下尖尖的',
  fact: '桃子的种子就是中间硬硬的桃核，外面毛茸茸的皮可以保护它。',
  steps: [
    {
      d: join(M(50, 34), C(44, 18, 24, 24, 22, 46), C(20, 66, 34, 82, 50, 86), C(66, 82, 80, 66, 78, 46), C(76, 24, 56, 18, 50, 34), 'Z'),
      tip: '画一个头顶带小窝的圆当桃子',
    },
    { d: join(M(50, 35), Q(45, 44, 47, 54)), tip: '从小窝往下画一条弯线' },
    { d: join(M(50, 34), L(50, 18), petal(50, 26, 0, 16, 330, 20)), tip: '小窝里竖一根柄，旁边一片叶子' },
    { d: join(circle(41, 56, 1.8), circle(59, 56, 1.8)), tip: '点上两只眼睛', fill: true },
    { d: arc(50, 60, 8, 25, 155), tip: '画一个弯弯的笑脸' },
  ],
} satisfies Work;
