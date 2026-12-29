import { circle, roundRect, join, M, L } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'crown',
  name: '皇冠',
  pinyin: 'huáng guān',
  en: 'Crown',
  category: 'festival',
  tags: ['生日'],
  difficulty: 2,
  hanzi: '皇',
  desc: '三个尖角，顶上各顶一颗珠子',
  steps: [
    { d: join(M(24, 66), L(18, 30, 38, 54, 50, 24, 62, 54, 82, 30, 76, 66)), tip: '画三个尖角当皇冠' },
    { d: roundRect(24, 66, 52, 14, 3), tip: '尖角下面画个长方形' },
    { d: join(circle(18, 26, 3.5), circle(50, 20, 3.5), circle(82, 26, 3.5)), tip: '每个尖上顶一颗小珠子' },
    { d: circle(50, 73, 3.5), tip: '中间画一颗大宝石' },
    { d: join(circle(35, 73, 1.8), circle(65, 73, 1.8)), tip: '两边再各点一颗小的', fill: true },
  ],
} satisfies Work;
