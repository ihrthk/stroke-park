import { arc, earc, join } from '../kit.ts';
import type { Work } from '../kit.ts';

// 两端的小云：三个鼓包 + 底线，弧线端点都落在这朵云的轮廓上
const cloudL = join(earc(12, 67.5, 6.5, 6.5, 90.5, 276.2), earc(22, 63, 9.5, 9.5, 191.9, 360.1), earc(32, 68.5, 5.5, 5.5, 264.8, 450.5), ' L12 74 Z');
const cloudR = join(earc(68, 68.5, 5.5, 5.5, 90.5, 275.2), earc(78, 63, 9.5, 9.5, 180.1, 347.9), earc(88, 67.5, 6.5, 6.5, 263.9, 450.5), ' L68 74 Z');

export default {
  id: 'rainbow',
  name: '彩虹',
  pinyin: 'cǎi hóng',
  en: 'Rainbow',
  category: 'nature',
  tags: ['天气'],
  difficulty: 2,
  hanzi: '彩',
  desc: '四道弯弯的弧线，两头藏在云里',
  fact: '雨后天上有许多小水滴，阳光穿过它们，就被分成了红橙黄绿蓝靛紫七种颜色。',
  steps: [
    { d: arc(50, 64, 34, 195.8, 344.2), tip: '画一道大大的弯弧' },
    { d: arc(50, 64, 29, 201.1, 338.9), tip: '里面再画一道一样的' },
    { d: arc(50, 64, 24, 201.2, 338.8), tip: '再往里画一道' },
    { d: arc(50, 64, 19, 189.5, 350.5), tip: '最里面再画一道短的' },
    { d: cloudL, tip: '左边画一朵小云挡住线头' },
    { d: cloudR, tip: '右边也画一朵小云' },
  ],
} satisfies Work;
