import { circle, roundRect, wave, join } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'ship',
  name: '轮船',
  pinyin: 'lún chuán',
  en: 'Ship',
  category: 'transport',
  tags: ['船'],
  difficulty: 3,
  hanzi: '船',
  desc: '层层甲板，大烟囱，一排圆窗',
  fact: '大轮船是用钢铁做的也能浮在水上，因为它肚子里有很多空气。',
  steps: [
    { d: 'M8 64 H92 L80 86 H20 Z', tip: '画一个梯形当船身' },
    { d: roundRect(22, 44, 56, 20, 2), tip: '船身上画一个长方形当船舱' },
    { d: roundRect(34, 32, 32, 12, 2), tip: '上面再叠一个小一点的驾驶舱' },
    { d: 'M55 32 L53 18 H65 L63 32', tip: '驾驶舱顶上画一个大烟囱' },
    { d: join(circle(59, 12, 3.2), circle(67, 8, 2.2)), tip: '烟囱上冒出两团烟' },
    { d: join(circle(30, 54, 2.5), circle(40, 54, 2.5), circle(50, 54, 2.5), circle(60, 54, 2.5), circle(70, 54, 2.5)), tip: '船舱里画一排圆圆的舷窗' },
    { d: wave(6, 90, 88, 3, 3), tip: '船底下画一条海浪' },
  ],
} satisfies Work;
