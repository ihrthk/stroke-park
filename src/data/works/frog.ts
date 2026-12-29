import { circle, ellipse, arc, wave, join } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'frog',
  name: '青蛙',
  pinyin: 'qīng wā',
  en: 'Frog',
  category: 'animals',
  tags: ['池塘'],
  difficulty: 2,
  hanzi: '蛙',
  desc: '头顶两个鼓包、一张大嘴巴',
  fact: '青蛙用舌头抓虫子，舌头又快又黏，一伸就粘住了。',
  steps: [
    {
      d: 'M20 62 C20 46 26 42 31 41 C31 30 45 30 45 41 Q50 45 55 41 C55 30 69 30 69 41 C74 42 80 46 80 62 Q80 80 50 80 Q20 80 20 62 Z',
      tip: '画一个头顶两个鼓包的大头',
      detail: '从左边起笔，往上一鼓、一凹、再一鼓，再绕回左边。',
    },
    { d: join(circle(38, 37, 2), circle(62, 37, 2)), tip: '两个鼓包里点上眼睛', fill: true },
    { d: join(circle(46, 47, 1), circle(54, 47, 1)), tip: '中间点两个小鼻孔', fill: true },
    { d: arc(50, 50, 16, 20, 160), tip: '画一张弯弯的大嘴巴' },
    { d: join(ellipse(78, 21, 2.2, 3), 'M76 18 Q70 13 72 9 Q77 12 76 18 Z', 'M80 18 Q86 13 84 9 Q79 12 80 18 Z'), tip: '右上角画一只小飞虫' },
    { d: wave(12, 86, 76, 2.5, 3), tip: '最下面画一条水波' },
  ],
} satisfies Work;
