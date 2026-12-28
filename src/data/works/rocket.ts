import { circle, star, join, M, Q, Z } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'rocket',
  name: '火箭',
  pinyin: 'huǒ jiàn',
  en: 'Rocket',
  category: 'transport',
  tags: ['太空'],
  difficulty: 4,
  hanzi: '火',
  desc: '尖尖的箭身，喷着火飞上天',
  fact: '火箭要飞得很快很快，每秒钟大约飞 8 公里，才能冲出地球。',
  steps: [
    { d: join('M50 8', Q(70, 24, 70, 50), 'V70 H30 V50', Q(30, 24, 50, 8), Z), tip: '画一颗子弹当箭身' },
    { d: circle(50, 40, 9), tip: '中间画一个大圆当舷窗' },
    { d: circle(50, 40, 4.5), tip: '舷窗里再画一个小圆' },
    { d: join('M30 56', Q(18, 66, 16, 84), 'L30 70', Z), tip: '左边加一片三角尾翼' },
    { d: join('M70 56', Q(82, 66, 84, 84), 'L70 70', Z), tip: '右边也加一片尾翼' },
    { d: 'M42 70 L45 78 H55 L58 70', tip: '底下画一个小梯形当喷口' },
    { d: 'M43 78 Q50 98 57 78', tip: '喷口下面画一团大火苗' },
    { d: 'M47 78 Q50 89 53 78', tip: '火苗里再画一团小的' },
    { d: join(star(20, 28, 5), star(80, 22, 4)), tip: '天上点两颗星星' },
    { d: join(circle(12, 46, 1.5), circle(87, 44, 1.8), circle(70, 12, 1.5)), tip: '再撒几颗小星星', fill: true },
  ],
} satisfies Work;
