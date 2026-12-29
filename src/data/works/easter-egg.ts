import { wave, circle, star, bulge, line, join, M, C, Z } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'easter-egg',
  name: '彩蛋',
  pinyin: 'cǎi dàn',
  en: 'Easter Egg',
  category: 'festival',
  tags: ['复活节'],
  difficulty: 2,
  hanzi: '蛋',
  desc: '一颗大大的蛋，画上波浪和小星星',
  fact: '复活节有画彩蛋、藏彩蛋的游戏，鸡蛋象征新生命的开始。',
  steps: [
    { d: join(M(50, 12), C(68, 12, 84, 38, 84, 58), C(84, 78, 68, 88, 50, 88), C(32, 88, 16, 78, 16, 58), C(16, 38, 32, 12, 50, 12), Z), tip: '画一个上窄下宽的蛋' },
    { d: wave(28, 50, 44, 3, 3), tip: '中间画一条波浪线' },
    { d: join(circle(40, 68, 2.5), circle(50, 72, 2.5), circle(60, 68, 2.5)), tip: '下面点三个小圆点', fill: true },
    { d: star(50, 31, 6), tip: '上面画一颗小星星' },
    { d: join(line(32, 90, 68, 90), bulge(68, 90, 32, 90, 36)), tip: '底下画个小蛋杯托住' },
  ],
} satisfies Work;
