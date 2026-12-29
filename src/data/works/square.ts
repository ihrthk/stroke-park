import { roundRect, line } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'square',
  name: '正方形',
  pinyin: 'zhèng fāng xíng',
  en: 'Square',
  category: 'basics',
  tags: ['形状'],
  difficulty: 1,
  hanzi: '方',
  desc: '四条一样长的边，四个直直的角',
  fact: '房子的墙、车窗、书本，都是方形。',
  steps: [
    { d: roundRect(20, 20, 60, 60, 1.5), tip: '从左上角开始，画四条边', detail: '四条边一样长，四个角都是直直的。' },
    { d: line(20, 50, 80, 50), tip: '中间画一条横线' },
    { d: line(50, 20, 50, 80), tip: '再画一条竖线，分成四个小格' },
  ],
} satisfies Work;
