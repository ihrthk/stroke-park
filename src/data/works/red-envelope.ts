import { roundRect, circle, bulge } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'red-envelope',
  name: '红包',
  pinyin: 'hóng bāo',
  en: 'Red Envelope',
  category: 'festival',
  tags: ['春节'],
  difficulty: 1,
  hanzi: '红',
  desc: '一个红信封，中间一枚金币',
  fact: '红包里的钱叫压岁钱，是长辈送给孩子的祝福。',
  steps: [
    { d: roundRect(28, 18, 44, 64, 4), tip: '画一个长方形当红包' },
    { d: bulge(72, 36, 28, 36, 30), tip: '上面画一条弯线当封口' },
    { d: circle(50, 60, 12), tip: '中间画一个圆当金币' },
    { d: circle(50, 60, 5.5), tip: '金币里再画一个小圆' },
  ],
} satisfies Work;
