import { circle, petal, join, M, Q } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'grapes',
  name: '葡萄',
  pinyin: 'pú táo',
  en: 'Grapes',
  category: 'fruit',
  tags: ['水果'],
  difficulty: 2,
  hanzi: '葡',
  desc: '六个小圆叠成一串，顶上一片叶',
  fact: '葡萄干就是葡萄晾干后的样子，糖分浓缩了所以特别甜。',
  steps: [
    { d: circle(50, 46, 8.5), tip: '先画一个圆当最上面的葡萄' },
    { d: join(circle(36, 48, 8.5), circle(64, 48, 8.5)), tip: '左右各贴着一个圆' },
    { d: join(circle(43, 60, 8.5), circle(57, 60, 8.5)), tip: '下面再画两个圆' },
    { d: circle(50, 72, 8.5), tip: '最下面再画一个圆' },
    { d: join(M(50, 37.5), Q(48, 27, 50, 16)), tip: '顶上画一根弯弯的梗' },
    { d: petal(49, 28, 0, 18, 212, 22), tip: '梗旁边画一片叶子' },
  ],
} satisfies Work;
