import { circle, roundRect, join } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'train',
  name: '小火车',
  pinyin: 'xiǎo huǒ chē',
  en: 'Train',
  category: 'transport',
  tags: ['火车'],
  difficulty: 3,
  hanzi: '车',
  desc: '方驾驶室、圆锅炉，烟囱还冒烟',
  fact: '最早的火车是烧煤的蒸汽火车，一边跑一边往炉子里加煤。',
  steps: [
    {
      d: 'M10 72 V40 Q10 36 14 36 H34 Q38 36 38 40 V72 H29 A7 7 0 0 0 15 72 Z',
      tip: '画一个方驾驶室，底下留缺口',
    },
    {
      d: 'M38 50 Q38 46 42 46 H76 Q80 46 80 50 V72 H76 A6 6 0 0 0 64 72 H58 A6 6 0 0 0 46 72 H38',
      tip: '右边接一根圆锅炉，底下留两个缺口',
      detail: '从驾驶室的右边墙出发，绕一圈回到驾驶室的右下角。',
    },
    { d: 'M64 46 V38 H59 L61 28 H75 L77 38 H72 V46', tip: '锅炉上画一个小烟囱' },
    { d: join(circle(66, 20, 3.5), circle(75, 16, 2.5)), tip: '烟囱上冒出两团烟' },
    { d: 'M44 46 Q44 39 49 39 Q54 39 54 46', tip: '烟囱左边加一个小圆包' },
    { d: roundRect(16, 44, 14, 12, 2), tip: '驾驶室里画一扇窗户' },
    { d: join(circle(22, 72, 7), circle(52, 72, 6), circle(70, 72, 6)), tip: '缺口里各画一个轮子' },
    { d: join(circle(22, 72, 2.4), circle(52, 72, 2.2), circle(70, 72, 2.2)), tip: '轮子中间各点一个圆点', fill: true },
    { d: 'M80 62 L90 72 H80', tip: '车头下面加一个三角扫雪器' },
  ],
} satisfies Work;
