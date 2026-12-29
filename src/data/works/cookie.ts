import { circle, arc, join } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'cookie',
  name: '饼干',
  pinyin: 'bǐng gān',
  en: 'Cookie',
  category: 'food',
  tags: ['甜点'],
  difficulty: 1,
  hanzi: '干',
  desc: '一个圆饼干，嵌着巧克力豆',
  fact: '早期的饼干是水手出海带的干粮，又干又硬，能放很久。',
  steps: [
    { d: circle(50, 50, 30), tip: '画一个大圆当饼干' },
    {
      d: join(circle(33, 40, 2.5), circle(67, 40, 2.5), circle(50, 28.5, 2.5), circle(30, 60, 2.5), circle(70, 60, 2.5)),
      tip: '边上嵌五粒巧克力豆',
      fill: true,
    },
    { d: join(circle(41, 50, 1.8), circle(59, 50, 1.8)), tip: '中间点两只眼睛', fill: true },
    { d: arc(50, 53, 6, 20, 160), tip: '画一个弯弯的笑' },
  ],
} satisfies Work;
