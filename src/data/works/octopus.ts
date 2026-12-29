import { circle, arc, join } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'octopus',
  name: '章鱼',
  pinyin: 'zhāng yú',
  en: 'Octopus',
  category: 'animals',
  tags: ['海洋'],
  difficulty: 2,
  hanzi: '鱼',
  desc: '圆脑袋，底下八条弯弯的腿',
  fact: '章鱼有 3 颗心脏，遇到危险还会喷墨汁逃跑。',
  steps: [
    { d: circle(50, 40, 24), tip: '画一个大圆当脑袋' },
    { d: join('M33 57 Q24 62 20 72 Q19 78 25 78', 'M40 62 Q33 70 32 80 Q32 86 38 84', 'M47 64 Q46 74 43 84 Q42 90 48 89'), tip: '左边画三条弯弯的腿', detail: '每条腿从圆的线上出发，往下弯，末端勾一个小钩。' },
    { d: join('M67 57 Q76 62 80 72 Q81 78 75 78', 'M60 62 Q67 70 68 80 Q68 86 62 84', 'M53 64 Q54 74 57 84 Q58 90 52 89'), tip: '右边也画三条腿' },
    { d: join(circle(42, 38, 1.8), circle(58, 38, 1.8)), tip: '点上两只眼睛', fill: true },
    { d: arc(50, 44, 8, 20, 160), tip: '画一个弯弯的笑' },
    { d: join(circle(82, 22, 3), circle(88, 13, 2)), tip: '旁边吐两个小泡泡' },
  ],
} satisfies Work;
