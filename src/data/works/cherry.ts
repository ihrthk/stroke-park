import { circle, petal, join, M, Q } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'cherry',
  name: '樱桃',
  pinyin: 'yīng táo',
  en: 'Cherry',
  category: 'fruit',
  tags: ['水果'],
  difficulty: 1,
  hanzi: '桃',
  desc: '两个小圆，两根柄头顶碰头',
  fact: '樱桃的柄越长，果子越容易被小鸟叼走，帮它传播种子。',
  steps: [
    { d: circle(34, 68, 15), tip: '画一个圆当左边的樱桃' },
    { d: circle(66, 68, 15), tip: '右边再画一个一样大的圆' },
    { d: join(M(34, 53), Q(36, 36, 50, 24), M(66, 53), Q(64, 36, 50, 24)), tip: '两个圆各伸出一根柄，顶上碰头' },
    { d: petal(50, 24, 0, 18, 330, 22), tip: '柄的头顶长出一片叶子' },
  ],
} satisfies Work;
