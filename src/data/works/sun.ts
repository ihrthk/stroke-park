import { circle, line, arc, pt, join } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'sun',
  name: '太阳',
  pinyin: 'tài yáng',
  en: 'Sun',
  category: 'nature',
  tags: ['天气'],
  difficulty: 1,
  hanzi: '阳',
  desc: '一个圆加一圈小短线，手抄报的老朋友',
  fact: '太阳离我们很远很远，光从太阳跑到地球，要走 8 分多钟。',
  steps: [
    { d: circle(50, 52, 18), tip: '画一个大圆当太阳' },
    {
      d: join(...[270, 315, 0, 45].map((a) => line(...pt(50, 52, 25, a), ...pt(50, 52, 34, a)))),
      tip: '圆的上面和右边画短线',
      detail: '短线像太阳伸出的小手，一条隔开一点再画下一条。',
    },
    { d: join(...[90, 135, 180, 225].map((a) => line(...pt(50, 52, 25, a), ...pt(50, 52, 34, a)))), tip: '下面和左边也补上短线' },
    { d: join(circle(44, 48, 1.3), circle(56, 48, 1.3)), tip: '点上两只眼睛', fill: true },
    { d: arc(50, 52, 8, 25, 155), tip: '画一个弯弯的笑脸' },
  ],
} satisfies Work;
