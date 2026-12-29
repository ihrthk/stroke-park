import { circle, line, join } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'truck',
  name: '大卡车',
  pinyin: 'dà kǎ chē',
  en: 'Truck',
  category: 'transport',
  tags: ['汽车'],
  difficulty: 3,
  hanzi: '车',
  desc: '前面小驾驶室，后面大货箱',
  fact: '大卡车的轮子越多，能拉的货就越重。',
  steps: [
    {
      d: 'M10 20 H58 Q60 20 60 22 V62 Q60 64 58 64 H31 A7 7 0 0 0 17 64 H10 Q8 64 8 62 V22 Q8 20 10 20 Z',
      tip: '先画一个大货箱，底下留缺口',
    },
    {
      d: 'M60 64 V38 Q60 34 64 34 H76 Q82 34 86 44 L90 52 V60 Q90 64 86 64 H83 A7 7 0 0 0 69 64 Z',
      tip: '右边接一个小驾驶室，底下也留缺口',
    },
    { d: 'M64 48 V38 H76 Q81 38 84 48 Z', tip: '驾驶室里画一扇窗户' },
    { d: join(circle(24, 64, 6), circle(76, 64, 6)), tip: '缺口里各画一个轮子' },
    { d: join(circle(24, 64, 2.2), circle(76, 64, 2.2)), tip: '轮子中间各点一个圆点', fill: true },
    { d: circle(87.5, 56, 1.8), tip: '车头点一个圆当车灯', fill: true },
    { d: line(4, 78, 96, 78), tip: '最后画一条虚线当马路', dash: true },
  ],
} satisfies Work;
