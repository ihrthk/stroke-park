import { line, roundRect, join } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'hot-air-balloon',
  name: '热气球',
  pinyin: 'rè qì qiú',
  en: 'Hot Air Balloon',
  category: 'transport',
  difficulty: 2,
  hanzi: '球',
  desc: '圆鼓鼓的大气球，下面吊个篮子',
  fact: '热气球靠火烧热空气飞上天，热空气比冷空气轻。',
  steps: [
    { d: 'M50 10 Q84 14 84 42 Q84 60 64 70 H36 Q16 60 16 42 Q16 14 50 10 Z', tip: '画一个上圆下尖的大气球' },
    { d: join('M50 10 Q38 42 43 70', 'M50 10 Q62 42 57 70'), tip: '从顶上画两条弯线分格子' },
    { d: roundRect(40, 78, 20, 13, 2), tip: '气球下面画一个小篮子' },
    { d: line(40, 84, 60, 84), tip: '篮子中间加一条横线' },
    { d: join(line(36, 70, 41, 78), line(64, 70, 59, 78)), tip: '气球和篮子之间连两根绳子' },
    { d: join('M6 20 Q9 17 12 20 Q15 17 18 20', 'M82 20 Q85 17 88 20 Q91 17 94 20'), tip: '气球两边各画一只小鸟' },
  ],
} satisfies Work;
