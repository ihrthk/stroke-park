import { arc, circle, drop, line, join } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'watermelon',
  name: '西瓜',
  pinyin: 'xī guā',
  en: 'Watermelon',
  category: 'fruit',
  tags: ['水果'],
  difficulty: 2,
  hanzi: '瓜',
  desc: '一个大半圆，带一条瓜皮边',
  fact: '西瓜的含水量超过 90%，是夏天解渴的水果。',
  steps: [
    { d: arc(50, 32, 36, 0, 180), tip: '画一个大半圆当一牙西瓜' },
    { d: line(14, 32, 86, 32), tip: '上面横一条线把口封住' },
    { d: arc(50, 32, 30, 0, 180), tip: '里面再画一条弧线当瓜皮' },
    { d: join(drop(31, 43, 3.2, 5.2), drop(69, 43, 3.2, 5.2)), tip: '两边各画一粒瓜子', fill: true },
    { d: join(circle(43, 46, 1.8), circle(57, 46, 1.8)), tip: '点上两只眼睛', fill: true },
    { d: arc(50, 50, 7, 25, 155), tip: '画一个弯弯的笑脸' },
  ],
} satisfies Work;
